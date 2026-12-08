"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code2,
  Terminal,
  Laptop,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Target,
  Layers,
  GraduationCap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BidiLTR } from "@/components/ui/BidiLTR";
import { Link } from "@/i18n/routing";

export default function CodicanMindsLabPage() {
  const t = useTranslations("CodicanPage");

  const objectives = [
    {
      id: "01",
      title: t("objectives.items.computational.title"),
      desc: t("objectives.items.computational.desc"),
    },
    {
      id: "02",
      title: t("objectives.items.programming.title"),
      desc: t("objectives.items.programming.desc"),
    },
    {
      id: "03",
      title: t("objectives.items.digital.title"),
      desc: t("objectives.items.digital.desc"),
    },
    {
      id: "04",
      title: t("objectives.items.project.title"),
      desc: t("objectives.items.project.desc"),
    },
  ];

  const programs = [
    {
      key: "cs",
      icon: BookOpen,
      tag: t("programs.items.cs.tag"),
      title: t("programs.items.cs.title"),
      desc: t("programs.items.cs.desc"),
    },
    {
      key: "coding",
      icon: Terminal,
      tag: t("programs.items.coding.tag"),
      title: t("programs.items.coding.title"),
      desc: t("programs.items.coding.desc"),
    },
    {
      key: "web",
      icon: Code2,
      tag: t("programs.items.web.tag"),
      title: t("programs.items.web.title"),
      desc: t("programs.items.web.desc"),
    },
    {
      key: "skills",
      icon: Laptop,
      tag: t("programs.items.skills.tag"),
      title: t("programs.items.skills.title"),
      desc: t("programs.items.skills.desc"),
    },
  ];

  const months = [
    {
      key: "m1",
      number: "01",
      phase: t("structure.months.m1.phase"),
      title: t("structure.months.m1.title"),
      desc: t("structure.months.m1.desc"),
      points: t.raw("structure.months.m1.points") as string[],
    },
    {
      key: "m2",
      number: "02",
      phase: t("structure.months.m2.phase"),
      title: t("structure.months.m2.title"),
      desc: t("structure.months.m2.desc"),
      points: t.raw("structure.months.m2.points") as string[],
    },
    {
      key: "m3",
      number: "03",
      phase: t("structure.months.m3.phase"),
      title: t("structure.months.m3.title"),
      desc: t("structure.months.m3.desc"),
      points: t.raw("structure.months.m3.points") as string[],
    },
  ];

  const enrollmentPoints = t.raw("enrollment.points") as string[];

  const enrollmentSteps = [
    {
      step: "01",
      title: t("enrollment.steps.s1.title"),
      desc: t("enrollment.steps.s1.desc"),
    },
    {
      step: "02",
      title: t("enrollment.steps.s2.title"),
      desc: t("enrollment.steps.s2.desc"),
    },
    {
      step: "03",
      title: t("enrollment.steps.s3.title"),
      desc: t("enrollment.steps.s3.desc"),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gray-50/70">
      {/* Hero Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-900 sm:text-sm">
              <Code2 className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>{t("hero.badge")}</span>
            </div>

            <div className="space-y-2">
              <h1 className="mx-0! font-heading text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
                {t("hero.title")}
              </h1>
              <p className="text-lg font-semibold text-[var(--color-primary)] sm:text-xl">
                {t("hero.headline")}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
              {t("hero.desc")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#enrollment-info">
                <Button
                  size="lg"
                  className="h-12 rounded-full bg-[var(--color-primary)] px-7 text-white hover:bg-[var(--color-primary-dark)]"
                >
                  <span>{t("hero.enrollBtn")}</span>
                  <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Button>
              </a>
              <Link href="/donate?cause=general">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-gray-300 px-7 text-gray-800 hover:bg-gray-50"
                >
                  {t("hero.supportBtn")}
                </Button>
              </Link>
            </div>
          </div>

          {/* Professional Code & Lab Visual Showcase */}
          <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-slate-950 shadow-sm">
            <Image
              src="/codican-lab-visual.svg"
              alt={t("hero.title")}
              width={1200}
              height={600}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent" />
            <div className="absolute bottom-5 start-5 flex items-center gap-3.5 rounded-2xl border border-white/90 bg-white/95 p-3 shadow-md backdrop-blur-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-white p-1">
                <Image
                  src="/codican-logo.jpg"
                  alt="Codican Minds Lab Logo"
                  width={48}
                  height={48}
                  sizes="48px"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="pe-2">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
                  JSWS Initiative
                </p>
                <p className="font-heading text-sm font-bold text-gray-950">
                  Learn • Build • Empower
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction & Mission */}
      <section className="border-t border-gray-100 bg-gray-50/70 py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <span className="inline-flex items-center rounded-full border border-red-200/80 bg-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              {t("mission.badge")}
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              {t("mission.title")}
            </h2>
            <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
              {t("mission.intro")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <Card className="h-full rounded-3xl border border-gray-200/80 border-t-4 border-t-[var(--color-primary)] bg-white p-7 sm:p-8 shadow-sm space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[var(--color-primary)]">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-900 sm:text-2xl">
                  {t("mission.missionTitle")}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                  {t("mission.missionDesc")}
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <Card className="h-full rounded-3xl border border-gray-200/80 border-t-4 border-t-slate-900 bg-white p-7 sm:p-8 shadow-sm space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
                  <Layers className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-900 sm:text-2xl">
                  {t("mission.approachTitle")}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                  {t("mission.approachDesc")}
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Educational Objectives */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
            <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-800">
              {t("objectives.badge")}
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              {t("objectives.title")}
            </h2>
            <p className="text-sm text-gray-600 sm:text-base">
              {t("objectives.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {objectives.map((obj, idx) => (
              <motion.div
                key={obj.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <Card className="flex h-full flex-col justify-between space-y-3 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="space-y-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-sm font-bold text-blue-800">
                      <BidiLTR>{obj.id}</BidiLTR>
                    </div>
                    <h3 className="font-heading text-base font-bold text-gray-900 sm:text-lg">
                      {obj.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                    {obj.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs & Learning Opportunities */}
      <section className="border-t border-gray-100 bg-gray-50/70 py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
            <span className="inline-flex items-center rounded-full border border-red-200/80 bg-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              {t("programs.badge")}
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              {t("programs.title")}
            </h2>
            <p className="text-sm text-gray-600 sm:text-base">
              {t("programs.subtitle")}
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {programs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                >
                  <Card className="flex h-full flex-col justify-between space-y-4 rounded-3xl border border-gray-200/80 bg-white p-6 sm:p-8 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                    <div>
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mb-2 font-heading text-xl font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three-Month Course Structure */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
            <span className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-800">
              {t("structure.badge")}
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              {t("structure.title")}
            </h2>
            <p className="text-sm text-gray-600 sm:text-base">
              {t("structure.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {months.map((month, idx) => (
              <motion.div
                key={month.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="flex h-full flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm transition-shadow hover:shadow-md">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                      <span className="rounded-full bg-slate-900 px-3.5 py-1 text-xs font-bold text-white">
                        {month.phase}
                      </span>
                      <span className="font-heading text-2xl font-bold text-gray-300">
                        <BidiLTR>{month.number}</BidiLTR>
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-gray-900">
                      {month.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                      {month.desc}
                    </p>

                    <ul className="space-y-2.5 pt-2">
                      {month.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs font-medium text-gray-700 sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Enrollment Information */}
      <section
        id="enrollment-info"
        className="scroll-mt-24 border-t border-gray-100 bg-gray-50/70 py-16 sm:py-20"
      >
        <div className="container mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
            <span className="inline-flex items-center rounded-full border border-red-200/80 bg-red-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              {t("enrollment.badge")}
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
              {t("enrollment.title")}
            </h2>
            <p className="text-sm text-gray-600 sm:text-base">
              {t("enrollment.subtitle")}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Eligibility & Participation */}
            <Card className="rounded-3xl border border-gray-200 bg-white p-7 sm:p-8 shadow-sm lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-[var(--color-primary)]">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-900 sm:text-2xl">
                  {t("enrollment.whoTitle")}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                {t("enrollment.whoDesc")}
              </p>

              <ul className="space-y-3 pt-1">
                {enrollmentPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-xs font-medium text-gray-700 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Enrollment Steps */}
            <div className="space-y-4 lg:col-span-6">
              <h3 className="font-heading text-xl font-bold text-gray-900 sm:text-2xl px-1">
                {t("enrollment.stepsTitle")}
              </h3>
              <div className="space-y-4">
                {enrollmentSteps.map((s) => (
                  <Card
                    key={s.step}
                    className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-xs font-bold text-white">
                      <BidiLTR>{s.step}</BidiLTR>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-heading text-base font-bold text-gray-900">
                        {s.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                        {s.desc}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Registration CTA */}
      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-block rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
                {t("cta.badge")}
              </span>
              <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                {t("cta.title")}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
                {t("cta.desc")}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/contact">
                  <Button
                    size="lg"
                    className="h-12 rounded-full bg-[var(--color-primary)] px-7 font-semibold text-white hover:bg-[var(--color-primary-dark)]"
                  >
                    <span>{t("cta.registerBtn")}</span>
                    <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </div>

            <Card className="space-y-4 rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 text-gray-900 shadow-xl lg:col-span-5">
              <h3 className="font-heading text-xl font-bold text-gray-950">
                {t("cta.visitTitle")}
              </h3>
              <div className="space-y-3.5 text-sm text-gray-600">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                  <span>{t("cta.address")}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-gray-900">
                    <BidiLTR>+92 307 2021882</BidiLTR>
                    <span className="text-gray-300">•</span>
                    <BidiLTR>+92 336 3398787</BidiLTR>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                  <BidiLTR className="font-semibold text-gray-900">
                    jswswelfare@gmail.com
                  </BidiLTR>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                  <span>{t("cta.hours")}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
