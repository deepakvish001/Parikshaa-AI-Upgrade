A botanical garden has `n` flower beds and `m` one-way paths. No walk along the paths ever returns to a bed it has left.

In each round, `k` tortoises sit on some beds (several may share one). Asha and Bharat take turns, Asha first. On a turn a player moves **every tortoise**, each along one path out of its bed. A player who cannot do this, because **at least one** tortoise has no path out, **loses**.

The winner wants the round to end **as soon as possible**. The loser wants it to last **as long as possible**.

**For every round, print the winner and the number of turns played.** Each round is separate.

Write the function `judgeRounds(n, edges, rounds)` (in Python and C: `judge_rounds`).
