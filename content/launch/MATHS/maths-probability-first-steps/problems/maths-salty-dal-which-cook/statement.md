There are `n` cooks. In a year cook `i` cooked the dal on `w[i]` days, and this cook's dal is salty with chance `p[i]` percent. Answer `q` questions `l r j s`:

- Only cooks `l` to `r` were on duty. Cook `i` cooked today with chance `w[i]` divided by the sum of `w` over `l..r`.
- The dal was then tasted: salty (`s = 1`) or not salty (`s = 0`).

**For each question, what is the chance that cook `j` (`l ≤ j ≤ r`) made this dal, now that you know the taste?**

**Bayes' rule:** P(cook j, given taste) = P(cook j) × P(taste, given cook j) / P(taste), where P(taste) adds `P(cook i) × P(taste, given cook i)` over all cooks on duty.

Write the function `whoCooked(w, p, queries)` (in Python and C: `who_cooked`) that returns one fraction in lowest terms per question.
