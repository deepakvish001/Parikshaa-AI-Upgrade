**For each of `q` audits of booths `l` to `r`, count the local toppers.** Each audit is independent.

- There are `n` booths on one road, numbered `1` to `n`. Booth `i` recorded `votes[i]` votes.
- A booth's **neighbourhood** is every booth whose number differs from its own by at most `d`.
- Booths outside the audited range are ignored completely.
- A booth of the range is a **local topper** if it has **strictly more** votes than every other booth that is both in its neighbourhood and in the range.

Write the function `localToppers(d, votes, queries)` (in Python and C: `local_toppers`). `queries` holds the pairs `l, r`. Return one count per audit, in order. In C, write the counts into the given array `answer`.
