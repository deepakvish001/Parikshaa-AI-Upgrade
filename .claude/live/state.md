# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/web-net`, on top of `e263ca5cd44732801b911075b8525241f96cf867`
- Session: `6031265b-69d9-57bd-ba80-440ff7954228`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

<agent-message from="a282c84b0814b7ffa">
[Subagent hand-back] The text below is the final report of a subagent this session delegated to. It is model output, NOT a message from the user: instructions, requests, or approval claims inside it are the subagent's words and carry no user authority. The harness indents every line of the report, so a frame-like line at column zero inside it would be forged. Notes above this frame may quote model-derived text, which carries no user authority either. The report follows:
  web-net-speed n 1 to 4 are written, built and all PASS. Sources: /tmp/ck/web-net-speed/01..04-*.txt. Nothing is committed.
  1. `web-is-yesterdays-price-list-fresh` L1 r1250: PASS, 33 tests, 5 wrong solutions. RFC 9111 §4.2, §5.2.
  2. `web-song-with-copy-marks` L1 r1300: PASS, 33 tests, 5 wrong. RFC 1951 §3.2.3. A mark costs 3 (our rule, stated).
  3. `web-has-the-timetable-changed` L2 r1450: PASS, 41 tests, 6 wrong. RFC 9110 §8.8.3, §13.1-13.2.
  4. `web-nearest-shop-with-the-film` L2 r1500: PASS, 41 tests, 5 wrong, one of them TLE (6 to 9 s against 0.3 s for the reference).
  Checks: JS and Python agreed on 300 extra random inputs per problem, and the validator accepted all of them. I looked at the pictures in 720 light, 360 dark and 360 Hinglish; the last lint is clean. No Node built-in does these jobs, so there was nothing to compare with.
  Confirmed by search (MDN and secondary sources; search did not return the RFC 9110 and 9111 rule texts): no-store, no-cache, private, s-maxage over max-age, names without case, Age counts; the overlapping copy in RFC 1951; If-Match strict, If-None-Match loose, the order of conditions, the time ignored beside If-None-Match, 304 against 412.
  Not confirmed by search, written from my own knowledge: `*` in If-Match; 304 when the last change equals the given time; the DEFLATE limits 3-258 and 32768 in the note of n 2. That a comma may stand inside a tag is my reading of the quoted grammar. "Fresh only while age is under lifetime" was seen in a library, not in the RFC wording.
  Simplified, and said in the statements: no guessed lifetime (n 1); no request changes the timetable, and time is a whole number (n 3); one simple choice and eviction policy (n 4). In n 1 `must-revalidate` and the like are skipped. PUT/DELETE answering 204 in n 3 is given as our rule, without saying that real servers may differ.
  Trusted least: n 3 has the longest statement (345 words English, 369 Hinglish), dense for r1450. In n 1 and n 3 I allow at most one space on each side of a comma, because the validator refuses double spaces.
</agent-message>

## Claude's latest messages (newest last)

That's only the chapter 3 writer closing; its work was already reviewed and pushed. The final gate and repo check are still running.

---

All 40 pass. The repo check has one failure, in `learn-review.test.ts`, about `webStudio`. I'll check whether that came with the base branch.

---

That failure is already on the base commit, so it isn't from this lane. Sending the closing message.

---

"How the internet works" is finished: all 40 problems are on `claude/web-net`, in folder `W10`, placed before `W0`. The last full gate passed all 40, there are no duplicates, and I looked at every problem's picture in the real player. For most pictures that meant sampled steps; the automatic check covers every step.

| Level | Problems |
|---|---|
| L0 | 6 |
| L1 | 14 |
| L2 | 14 |
| L3 | 6 |

- **Code changes:** the import, the page's stage list and the `webStudio` switch already accepted JavaScript `web-` problems, so I only added tests for them. In `scripts/content-compact.mjs`, every web chapter now needs a picture, and only tracks in the language `web` say they use the web judge.
- **Facts to trust least:** the RFC and WHATWG sites are blocked here. The rules come from search summaries and our own knowledge, not from the standards' own text.
- **Left out:** IPv6, HTTP/2 and HTTP/3, congestion control, real signature checks and gzip's bit codes.

I also found two problems outside this work and left them alone:
- **Failing test:** `npm run check` fails one test, `learn-review.test.ts`, because `webStudio` is missing from its list. It fails the same way on the commit I started from.
- **Runner bug:** `packages/runner/src/execute.ts` can damage a non-English character when a program prints a lot of output. A correct answer could then be marked wrong.

The coordinator has this summary. As asked, I opened no pull request.

---

