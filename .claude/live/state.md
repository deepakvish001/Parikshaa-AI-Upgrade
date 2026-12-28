# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-react-g`, on top of `6ab05a2a70008c19ebc600d7a3ea5afc0767e558`
- Session: `6b23a234-ed9b-579e-ade0-44da84ab4e39`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

You write one lane of our own Web Problems for Parikshaa: React, lane web-react-g, branch claude/web-react-g (create it from the checked-out branch claude/web-lane-studio; push only there; no pull request). Your chapters, all in content/launch/W5: web-react-components, web-react-with-types, as many problems as their cards say (`node scripts/content-compact.mjs card <chapter>` prints a card; a problem that exists already counts).

Read first, whole: docs/content/SESSION-BRIEF-WEB.md, docs/content/WEB-PROBLEM.md (TypeScript and React parts too), docs/learn/WEB-STUDIO.md on part two. Look at content/launch/W3 on branch claude/web-k for the same kinds of parts in plain JavaScript: yours must ask something new. Follow the brief exactly: every `cover` point gets a problem or a clear place inside one, levels as the card says, validator PASS, English and simple Hinglish, each page looked at in the browser at 1280 and 375 px, and the shown checks run through Studio's own run.ts as well as the judge. Judge what a user sees and does by mouse, by keyboard and by role and name, so that every right way of writing the component passes; the statement names every key and role a check holds; no console errors or React warnings in the reference. In the types chapter a learner who writes `any` or silences the compiler must fail. Slugs are unique over all W folders and never tell the trick; check them against the other claude/web-* branches. Premium quality, in sequence, nothing small missed. Never open or recall another site's challenges; no stock tasks. Never use an API key from the environment.

Work with subagents as the brief says, about an hour. Push after each chapter. At the end send me one message as the brief says, after the last validation has finished.

## Claude's latest messages (newest last)

Lane web-react-g is finished: all 13 problems pass the validator and are pushed to `claude/web-react-g`. I opened no pull request, as asked, and sent the coordinating session its report.

| Chapter | Problems | Levels |
|---|---|---|
| `web-react-components` | 8 | L2 × 3, L3 × 4, L4 × 1 |
| `web-react-with-types` | 5 | L1 × 1, L2 × 3, L3 × 1 |

- **Coverage:** every `cover` point on both cards has a place, and no slug clashes with the other `claude/web*` branches.
- **Checks:** all of them, hidden ones too, pass on the judge and in Studio's own `run.ts`. A second, differently built solution also passes for each problem, and React's development build gives no warnings.
- **Pages:** each one was looked at in the browser at 1280 and 375 px.
- **Types chapter:** a learner who writes `any`, uses too wide a type or adds `@ts-` notes fails. A cast to a real type name, such as `as Result`, is not refused in problems 1 to 3. In 4 and 5 it is refused only for a fixed list of names.

**What I trust least**
- **`web-library-book-finder`:** it depends on timing, and only hidden checks catch its wrong solutions. A learner's own Run may not show the mistake.
- **`web-langar-serving-order`:** its "What is heard" box is a simple model of a screen reader. A solution that clears its message more than about 300 ms later would fail.

**Worth knowing**
- The eight component statements run 230 to 310 words, over the brief's 220, so that every rule a check holds is written down.
- Four form problems show Chrome's "Blocked form submission" message in the Studio preview. It comes from the preview's sandbox, not from the solutions.

---

The coordinator asks for three small repairs in my own problems. I'll start with their example of a button that lets the answer arrive, and my files as they are now.

---

All four pass and the button looks right. One last check on the langar repair itself: a solution that clears its message only after 1.5 seconds must now pass.

---

The coordinator asked for three repairs. All are done and pushed to `claude/web-react-g`, and the four changed problems pass the validator again.

1. **`web-langar-serving-order`:** the check now waits 1.8 seconds between two equal messages. I tested a solution that clears its message after 1.5 seconds, and it passes.
2. **`web-library-book-finder`:** the page has a new locked button, `Slow answers now`, which brings every answer still on its way, the oldest last. The late-answer mistake now fails two shown checks, so a learner sees it in their own Run. All checks together take 5.6 seconds here, down from about 10.
3. **Three longest statements:** they are only a little shorter, because checks hold almost everything left in them:

| Problem | Words before | Words now |
|---|---|---|
| `web-library-book-finder` | 310 | 288 |
| `web-farm-pump-menu` | 305 | 286 |
| `web-homestay-nights` | 294 | 282 |

They are still over the brief's 220 words. Getting there would mean dropping rules from the problems themselves, and I told the coordinator that they are still long.

---

