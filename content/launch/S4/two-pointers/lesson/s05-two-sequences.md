In the third form, each pointer lives in its own list. `i` walks over list `A`, `j` walks over list `B`, and both only move forward.

**Merge 2 sorted lists.** At Dadar station, the Western and Central lines each give a sorted list of departure times, and the board shows them merged. Look at the 2 fronts, `A[i]` and `B[j]`. Write the smaller one to the board and move that pointer. When one list runs out, copy the rest of the other. The cost is O(n + m).

**Common elements.** The library and the computer lab each keep a sorted list of roll numbers. Who is on both? Compare the fronts:

- `A[i] < B[j]`: `A[i]` cannot appear later in `B`, because `B` only grows. Move `i`.
- `A[i] > B[j]`: the same idea, so move `j`.
- Equal: print it once, then skip all its copies in both lists.

**Is a word hidden in a text, in order?** To check `chai`, move `j` over the text. Move `i` over `chai` only when the letters match. If `i` reaches the end, the answer is yes.

**Worked example 3** merges the timetables into `5 9 18 18 25 30 47 52 60 70 81`. It also finds the students on both lists: `4 8 15`.
