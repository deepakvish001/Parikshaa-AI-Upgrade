# Live state at the last autosave (the time is in the autosave commit)

- Branch: `deepakvish001/admiring-einstein-ifwyi2`, on top of `d15cc54246956ca40e2bfcf81210f961e311f845`
- Session: `6bc0e8a1-33ee-50d7-93e2-b11776e8a8df`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Act as art director, product designer, motion designer and senior frontend engineer in one. Give me 5 really different designs for Parikshaa Learn. I will choose one.

READ FIRST
- docs/HANDOFF.md, docs/learn/DESIGN-SYSTEM.md, docs/learn/DESIGN-STUDY.md, docs/learn/DESIGN-V3.md, docs/learn/USER-FLOWS.md
- Current look: packages/e2e/visual/__screenshots__/ (learn-launch-aaj, learn-problems, learn-workspace, learn-lesson, learn-roadmap, learn-plan, public-landing; 1440 and 390, dark and light)

PERMISSION, FOR THIS MOCK ONLY
DESIGN-SYSTEM.md is marked final, but for these mocks you may change colours, fonts, layout, cards, icons, motion and navigation. Keep the logo "Pass" exactly as it is, the feature names, the flows and the real content. UI text in English only.

WHAT IS WRONG TODAY
- Black page with black bordered boxes of equal weight; nothing leads the eye.
- Sidebar with more than 20 links; a new student cannot see what to do now.
- Almost no pictures; the dry run, our best idea, is hidden inside lessons.
- I rejected earlier mocks for looking like a template (pastel, big cards) and like TUF (black page, tree sidebar, right rail). Do not return to either, and do not look like LeetCode.

WHO USES IT
BTech, BCA, MCA students and freshers in India preparing for placements. Mostly Android phones, sometimes a laptop, often slow internet. They come daily, tired, for 20 to 60 minutes. The screen must answer in 3 seconds: what do I do now, how far am I, what do I get for it.

MAKE 5 DIRECTIONS
Each needs its own idea taken from the world of exams, code or learning, not from another website. They must differ in navigation, layout, typography, colour, icon style, illustration and motion. A new colour on the same layout does not count. One safe, three confident, one bold. At least two must have light mode as the main look.

SCREENS IN EACH DIRECTION (working HTML, real data from the repo)
1. Today: the next task, progress, streak
2. Problem workspace: statement, code, run, wrong answer and accepted states
3. Lesson with a dry run that plays step by step
4. Public landing page, first two sections
Every screen at 390 and 1440 px, in light and dark.

EVERY DIRECTION ALSO NEEDS
- At most 5 main menu items; everything else reachable through search and one "More"
- Tags with one meaning per colour: Easy, Medium, Hard, topic, company, New, Plus. Never colour alone, also a word or icon
- One icon set, and one illustration style drawn as SVG
- Loading, empty and error states, hover, focus and pressed

MOTION
- One signature moment that explains something, for example code lines and array cells moving together in the dry run, or tests turning green one by one
- Small answers to tap, hover, open, finish: 120 to 280 ms, transform and opacity only, 60 fps
- No motion while someone reads or types code. Respect prefers-reduced-motion
- The exam-taking pages are not part of this: they stay calm

SPEED
- Stay inside bundle-budget.json; no animation library over 15 KB g …

## Claude's latest messages (newest last)

Pehle docs aur current screenshots padhta hoon, phir 5 ideas likhunga.

---

