A catering company runs the mess in 40 hostels across Pune. It has `n` employees with ids `1` to `n`. Every employee has one boss, except the **top bosses**, who have none. `boss[i]` is the id of employee `i`'s boss, or `0` if employee `i` is a top boss. There can be several top bosses, and a boss can have a bigger id than the employee.

Nobody is above themselves: if you follow bosses from anyone, you always reach a top boss.

The **level** of an employee is:

- `1` for a top boss;
- `1` + the level of their boss for everyone else.

So a cook under a mess manager under a top boss is at level 3.

**Print the level of every employee, and on a second line the largest level.**

Write a function `levelOf(i)` (in Python and C: `level_of`) that returns the level of employee `i`. The natural idea is recursive: the level of `i` is the level of `boss[i]`, plus 1. Two things to watch:

- One chain can hold all `100000` employees. If every employee climbs the whole chain again, that is about `5 · 10^9` steps. Store `level[i]` the first time you find it, and give the stored value the next time.
- The same chain makes a recursion `100000` calls deep. That fits in C++ with an 8 MB stack. In Java, run the work in a thread with a big stack. In Python, C and JavaScript, use a loop and your own stack.
