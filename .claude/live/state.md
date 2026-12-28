# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-react-a`, on top of `9466278fe5bcb856513d615cea37ecec6ea71f58`
- Session: `a6f4ad2d-3d00-518a-bafc-598a11a88423`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write one lane of our own Web Problems for Parikshaa: React, lane web-react-a, branch claude/web-react-a (create it from the checked-out branch claude/web-lane-studio; push only there; no pull request). Your chapters, all in content/launch/W5: web-react-first-components, web-react-props, web-react-showing, as many problems as their cards say (`node scripts/content-compact.mjs card <chapter>` prints a card; a problem that exists already counts).

Read first, whole: docs/content/SESSION-BRIEF-WEB.md, docs/content/WEB-PROBLEM.md (TypeScript and React parts too), docs/learn/WEB-STUDIO.md on part two. Follow the brief exactly: every `cover` point gets a problem or a clear place inside one, levels as the card says, validator PASS, English and simple Hinglish, each page looked at in the browser at 1280 and 375 px, and the shown checks run through Studio's own run.ts as well as the judge. Judge what a user sees and does, so that every right way of writing the component passes; no console errors or React warnings in the reference. This is the start of React: the first problem must be solvable by someone who knows HTML, CSS and JavaScript and has never seen JSX. Slugs are unique over all W folders and never tell the trick; check them against the other claude/web-* branches. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges; no stock tasks (counter, todo list). Never use an API key from the environment.

Work with subagents as the brief says, about an hour. Push after each chapter. At the end send me one message as the brief says, after the last validation has finished.

## Claude's latest messages (newest last)

Props (7 problems) and the first three Showing problems are pushed. Only Showing 4 to 6 is still being written.

---

The eight First components items all PASS. The second batch only hit my own time limit, so I'm running it again in two halves while I read the last three.

---

Everything passes. One gap is left: the second right solutions ran in Studio but not on the judge. I'll check that now, along with the slugs, after pushing.

---

All 21 React problems of this lane are written and pushed to `claude/web-react-a`, and every one passes the validator on the web judge. I opened no pull request, as you asked.

| Chapter | Problems | Levels |
|---|---|---|
| First components | 8 | L0 6, L1 2 |
| Props | 7 | L0 4, L1 3 |
| Showing by condition | 6 | L0 2, L1 3, L2 1 |

- **Coverage:** every `cover` point has a problem or a clear place inside one, and no slug clashes with the other `claude/web-*` branches.
- **Checks beyond the validator:**
  - The shown checks pass in Studio's own `run.ts`.
  - The reference solutions give no warnings in development React.
  - 39 second right solutions, one or two per problem, pass on the judge.
  - The start and solved page of each problem were looked at in the browser at 1280 and 375 px.

**What I trust least**
- `web-sleeper-bus-tickets` uses one fixed set of tickets, so an answer with the values typed in cannot be told apart.
- `web-ration-card-fields` and `web-money-order-form` have dense statements. The second is 226 words, just over the 220 limit.
- `web-yoga-camp-form` opens with an empty preview, because its starter does not build on purpose.
- In `web-boat-ghat-board`, reading the data only once passes Run and fails only on Submit.

**Studio bug outside this lane:** in Run, a check that presses a character key or Backspace does not reach a field React controls, though the judge handles it. Because of this, one hidden check each in `web-print-shop-bill` and `web-sunday-stall-order` fails in Run. A shown check written that way would reject right answers, so mine avoid it.

---

