At a village dairy every milk can passes three meters before it is poured into the tanker. Each meter shows a whole number from 0 to 999. A can is then marked `1` (send it back) or `0` (take it).

You get the readings and marks of `n` old cans, and only the readings of `m` new cans. **Give every new can its mark.**

What the dairy can tell you about its data:

- The right mark depends only on the three readings. Nobody has the rule on paper, and the old clerk says that "a bit more" on one meter can flip the mark, and a bit more again can flip it back.
- About 15 of 100 old marks were written wrong, at random. New cans are judged by their **right** marks.
- On some days a meter shows mostly small numbers, and on some days one is stuck at a single number. Now and then all three show only multiples of 20.
- A full day has 36000 old and 36000 new cans, and the tanker does not wait: the time limit is 6 seconds.

The score of a file is taken over all new cans of all its cases together:

$$\text{score} = 100 \cdot \frac{\text{new cans with the right mark}}{\text{all new cans}}$$

The file is accepted when $\text{score} \ge \text{bar}$. The bar stands in the first line of the file: 92 for full days, 80 or less for files with at most 1500 old cans a case.

**Write `mark_cans(old, marks, new)`.** `old` is an `(n, 3)` whole-number array, `marks` a 1-D array of 0 and 1, `new` an `(m, 3)` array. Return `m` marks, each 0 or 1, in the order of `new`. The cases have nothing to do with each other. Any method is welcome.
