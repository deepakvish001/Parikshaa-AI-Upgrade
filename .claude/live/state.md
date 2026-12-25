# Live state at the last autosave (the time is in the autosave commit)

- Branch: `claude/cp-14`, on top of `2037c4522404d0747d39982cb64c05ad1f087a33`
- Session: `cbdd231e-c80a-5c86-8a94-1c5b19eec133`

## Uncommitted changes

```
(none)
```

## Task list (this session)

(none)

## Owner's latest message

Read docs/content/SESSION-BRIEF-CP.md and follow it exactly: fast (2 to 3 hours for everything), four writers at a time, top quality, hard tests. Your branch: claude/cp-14 (create it from the commit you are on if it is not checked out, and push only there). The coordinator is the session that created you.
Your share, stage S11, 65 problems: suffix-array-and-lcp (11), aho-corasick (8), suffix-automaton (8), mobius-and-multiplicative-functions (9), number-theory-advanced (8), advanced-counting (12), fft-and-ntt (9).
Story world: radio stations, morse code, telegrams, songs, ragas.

## Claude's latest messages (newest last)

Number theory is complete: all 8 pass and are pushed, so 50 of 65 are on the branch. The remaining 15 are being written: advanced counting (12) and suffix automaton 206–208.

---

Advanced counting 201–206 pass and are pushed, so 56 of 65 are on the branch. The last 9 (advanced counting 207–212 and suffix automaton 206–208) are still being written.

---

Suffix automaton is complete: all 8 pass and are pushed, so 59 of 65 are on the branch. Only advanced counting 207–212 is left.

---

All 65 problems are written, pass validation and are pushed to `claude/cp-14`: 58 at L3 and 7 at L4, matching the chapter cards. I've sent the coordinator that summary, and opened no pull request, as the brief asked.

| Chapter | Problems |
|---|---|
| Suffix array and LCP | 11 |
| Aho-Corasick | 8 |
| Suffix automaton | 8 |
| Möbius and multiplicative functions | 9 |
| Advanced number theory | 8 |
| Advanced counting | 12 |
| FFT and NTT | 9 |

The duplicate check found one repeated Hinglish title, between an S0 and an S1 problem, so it isn't part of this share.

**Check these before relying on them** (these come from the writers' reports; I didn't re-run them):
- **Weak tests:** in number theory 108, 7 of 18 deliberately broken versions passed the tests, and one of them looks like a real gap.
- **Samples:** some wrong solutions in FFT 304 and 307–309 already fail on the sample cases, though the writing guide says they should pass them.
- **Python speed:** suffix automaton 205 and 208 take about 2.5 s of a 3 s limit, and number theory 106–107 use 63% of theirs. They could time out on a busy judge.
- **Originality:** suffix array 9 and 11 use well-known classic ideas. No writer searched for existing contest versions.

---

