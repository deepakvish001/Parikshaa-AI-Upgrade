For each of `q` towers of a binary tree, find how many seconds a whistle starting there takes to reach every tower.

- Every tower has its own number. Sight lines join a tower with its children.
- When a guard whistles, the guards of all joined towers repeat it one second later, then their neighbours, and so on, both up and down.
- Each of the `q` choices is on its own.

**For each tower, give the number of seconds until every tower has heard the whistle.**

Write the function `hearTimes(root, starts)` (in Python and C: `hear_times`) that returns the `q` answers in the given order.
