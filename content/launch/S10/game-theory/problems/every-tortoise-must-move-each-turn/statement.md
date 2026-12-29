For each round, find who wins and how many turns are played.

- `n` flower beds and `m` one-way paths. No walk ever returns to a bed it has left.
- In a round, `k` tortoises sit on some beds (several may share one). Asha and Bharat take turns, Asha first.
- A turn moves **every tortoise**, each along one path out of its bed.
- A player who cannot, because **at least one** tortoise has no path out, **loses**.
- The winner wants the round to end **as soon as possible**; the loser wants it **as long as possible**.

**For every round, print the winner and the number of turns played.** Rounds are separate.

Write the function `judgeRounds(n, edges, rounds)` (in Python and C: `judge_rounds`).
