There are `n` polling booths on one road, numbered `1` to `n`. Booth `i` recorded `votes[i]` votes. A booth's **neighbourhood** is every booth whose number differs from its own by at most `d`.

An observer audits only a stretch of booths `l` to `r`. Booths outside the stretch are ignored completely. A booth of the stretch is a **local topper** if it has **strictly more** votes than every other booth that is both in its neighbourhood and in the stretch.

**For each of `q` audits, count the local toppers.** Each audit is independent.

Write the function `localToppers(d, votes, queries)` (in Python and C: `local_toppers`). `queries` holds the pairs `l, r`. Return one count per audit, in order. In C, write the counts into the given array `answer`.
