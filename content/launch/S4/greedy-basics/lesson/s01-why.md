Many problems ask for the **best** plan: the most talks in 1 hall, the least total waiting at a counter, the most items for a budget, the fewest coins for an amount. A plan is a list of choices, and the number of possible plans grows very fast. 20 talks have 2^20, about 10^6, subsets. 20 customers can stand in 20! orders, which is more than 2 · 10^18. Trying them all is out of the question.

A **greedy** algorithm does not try them all. It makes 1 choice at a time, takes the choice that looks best right now, and never goes back. When it works, it is the simplest fast solution there is: usually a sort and 1 loop, O(n log n) in all.

The catch is in the words "when it works". Many greedy ideas sound right and are wrong. So this chapter teaches 2 skills along with the algorithms:

- **Proving** a greedy right, with the **exchange argument**: take any best plan and swap its choices, 1 by 1, for the greedy's choices without making it worse.
- **Breaking** a greedy, with a **counter-example**: a small input where the greedy's answer is not the best one. You will make it a habit to look for one before you trust any greedy.

Where it shows up:

- **Interviews** love greedy because the code is short and the reasoning is the real test. "Why does sorting by end time work?" is a common follow-up.
- **Contests** at ratings 1000 to 1800 often have a greedy core hidden behind a story. The hard part is to find the right order to sort by.
- **Later stages** build on it. S5 adds a heap to greedy and covers intervals in depth. S7 brings dynamic programming (DP) for the problems where greedy fails.

The 18 practice problems after this lesson are all greedy, and almost every one has a tempting wrong greedy. Read the sections on counter-examples and the exchange argument before you start them.
