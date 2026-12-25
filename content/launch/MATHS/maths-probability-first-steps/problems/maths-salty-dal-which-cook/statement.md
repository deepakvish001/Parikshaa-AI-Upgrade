The hostel mess has `n` cooks. In one year cook `i` cooked the dal on `w[i]` days, and when this cook makes it, it comes out salty with chance `p[i]` percent.

You are asked `q` questions. Each question is `l r j s`:

- In that week only cooks `l` to `r` were on duty. The cook of the day is one of these days of work: each of their `w` days is equally likely, so cook `i` has chance `w[i]` divided by the sum of `w` over `l..r`.
- Then the dal was tasted: it was salty (`s = 1`) or not salty (`s = 0`).

**For each question, what is the chance that cook `j` (`l ≤ j ≤ r`) made this dal, now that you know the taste?**

This turns a chance around. **Bayes' rule** says: P(cook j, given taste) = P(cook j) × P(taste, given cook j) / P(taste), where P(taste) adds `P(cook i) × P(taste, given cook i)` over all cooks on duty.

Write the function `whoCooked(w, p, queries)` (in Python and C: `who_cooked`) that returns one fraction in lowest terms per question.
