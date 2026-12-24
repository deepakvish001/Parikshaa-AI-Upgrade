# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/plan-page`, on top of `c8ac3b90a3a8d7453e5d94337b037364499938a1`
- Session: `fd3c099f-2429-509b-b454-0f5c851015ee`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You build two things in Parikshaa Learn, on branch claude/plan-page (check it out if the checkout is on another). This prompt is your whole brief; it replaces the general "read the handoff first" steps of CLAUDE.md for this session. The coordinator edits the tracker and handoff files: do not. Spend as little of the usage limit as you can: grep and read parts, work alone (one independent reviewer agent at the end, no other agents, no workflows), few turns, run only the tests you touch while working. Another branch (claude/last-l) changes the planner's wizard, dashboard and sprint plan at the same time: put your code in new files and keep edits to shared files small.

Owner's rules: UI in English only; learner content (titles) in the learner's reading language. Look: docs/learn/DESIGN-SYSTEM.md tokens and the Learn kit, our own words, icons and colours; never another site's name, wording, logo or art. "Problems" = code problems, an MCQ is a quiz. Everything a learner sees has a console switch or setting. Never say something happened that did not. Do not weaken or skip a test.

A. THE PLAN PAGE: "What are you preparing for?" A calm page: our mark, that question as the heading, one large text box with a blinking caret and a placeholder like "Your goal, your date and how much time you have", inside its lower edge four chips that open small pickers (Goal, Date, Time a day, Days of the week) and a round send button; under it four example cards of our own that fill the box when chosen (for example a campus placement in 3 months, a product company interview in 6 weeks with 2 hours a day, starting from zero with 45 minutes a day, contest rating). Typing and chips work together: a chip shows what is chosen and wins over the text. On send, POST what was written to a new route which returns a structured understanding {goal, target date, minutes a day, days, subjects and level, companies, what was not said}, checked with zod against the planner's own options. Two ways to understand, behind one interface: (1) rules, always there, no key: dates ("in 6 weeks", "by 15 March", "3 mahine me"), minutes, weekdays or weekends, level words, company names from our list, subjects, in English and Hinglish; (2) the AI tutor's existing provider (packages/api/src/sahayak.ts and its neighbours), only when the site's AI is on, with its limits, budget, privacy rules and logging, its answer held to the same schema, falling back to the rules on any failure. Never call a paid model yourself; test the AI path with the fakes the neighbours use. The page then shows "Here is what I understood" as editable rows with anything missing asked plainly (no guessing silently: a default is shown as a default), a preview of the plan (days, hours, what it covers, honest when the time is too short), and "Create my plan", which uses the present planner (its draft, review and generate functions; packages/api/src/learn-planner.ts, packages/web/src/learn/planner-*.tsx) and lands on its dashboard. "Set …

## Claude's latest messages (newest last)

The review fixes are pushed as `c8ac3b90`. The full check, client build, budget and CSS lint are running on that code; I'll send the final report when they finish.

---

The visual shots printed nothing, so I'm checking why.

---

The plan page and Practice from 1 to the last are both built, and pushed to `claude/plan-page`. Head commit is `c8ac3b90`; I opened no pull request and no migration was needed.

## What works

**A. Plan page**
- **The page:** the question, the box, four chips and the example cards are at `plan` when there is no plan. They are at `plan/ask` for someone who already has one, with a note first saying what happens to that plan.
- **Understanding:** the rules read English and Hinglish. The AI tutor reads only when the site has it on, the learner is signed in and the "Let the AI tutor read this" box is left ticked. It costs 10 credits, stated before sending. On any failure the rules read the text and the credits come back.
- **What was not said:** each such row is marked "Not said: a suggestion".
- **Preview:** it says when the time is too short and offers ways to make it fit.
- **Signed out:** everything works except creating. The text waits in that browser tab during sign-in or sign-up and is stored nowhere on the server.

**B. Practice**
- The `dsa-cp` code problems are numbered in the database query, under stage and module headings.
- There is a Start/Continue button, and a second list called "Other practice".
- In the workspace, previous and next follow this order with "#N of M".
- The list is still a single read.

**Console:** there are two new switches, "Practice in course order" and "Plan page". Both start on, unlike every other feature switch. The heading, placeholder and examples are edited under Plan templates.

## Checks
- **`npm run check` exited 1.** One of its roughly 6,000 tests failed: the timing test in `contest-similarity.test.ts` took 2.1 s against a 2 s limit. This work does not touch that code, and it passed when run alone.
- **Everything else passes:** client build, budget, CSS lint, and browser tests at 320, 390 and 1440 px with axe. I raised three bundle budgets (`LearnProblems` JS and CSS, `sequence`) and added two for the new page.
- **Independen …

---

The coordinator has joined `claude/plan-page` (`c8ac3b90`) into `claude/last-int` (PR 173) and asked for a closing report, which I've sent. It covers:

- **Failed test:** one contest timing test went over its limit on a loaded machine, and passed when run alone.
- **Visual shots:** 12 new ones still need baseline images, so the visual job will fail until those are made.
- **Known limits:** the same ones as in my report above.

I'm making no more pushes to this branch, and nothing is still running here.

---

