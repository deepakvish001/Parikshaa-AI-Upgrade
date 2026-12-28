A model has `k` parts, and each can be switched on or off. A full ablation needs $2^k$ runs, but a report shows only some of them. What can its table tell about the parts at all, and how few runs would settle one open question?

### The effects

The true score of a run is a sum of **effects**: a base number, one number for each part that is on, and one number for each pair of parts that are both on.

$$\text{score}(S) = b + \sum_{i \in S} w_i + \sum_{i < j,\ i, j \in S} w_{ij}$$

Here $S$ is the set of parts that are on. There are no effects of three or more parts together. Every effect may be any real number. Suppose each run in the table shows its true score exactly.

### What the table can tell

Effects are written in the order: base, parts 1 to `k`, then pairs (1,2), (1,3), …, (1,k), (2,3), …, (k−1,k).

- A **blind change** adds a number to each effect, not all of them zero, and leaves the score of every run in the table as it was. It **touches** the effects whose number is not zero.
- An effect is **free** if no blind change touches it: the table fixes its value.
- A blind change is **minimal** if no other blind change touches only some of the effects it touches, and fewer of them.
- Two effects are **mixed** if some minimal blind change touches both. A **group** is made by joining mixed effects: if x is mixed with y, and y with z, all three are in one group.

**Write two functions:**

- `blind(runs, k)` returns two things. First, the largest number of blind changes of which none is a sum of multiples of the others. Second, a list with one label for each effect: `0` for a free effect; otherwise the number of its group, where groups are numbered 1, 2, … in the order in which they first appear in the list.
- `fewest_extra(runs, k, a, b)` returns the smallest number of runs, any on/off settings, that must be added to the table so that one named effect becomes free. The effect is that of part `a` if `b` is 0, and of the pair (`a`, `b`) otherwise. Return 0 if it is free already.

`runs` is a list of strings such as `"0110"`, where character number `i` is `1` if part `i` is on. The program around your functions reads the cases and prints the results.
