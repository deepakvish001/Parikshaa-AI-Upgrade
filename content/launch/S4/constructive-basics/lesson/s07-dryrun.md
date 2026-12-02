The player runs the dry-run program. It builds the zig-zag for n = 7 and then checks it the way a checker would.

| step | what happens | the array |
|---|---|---|
| start | 1..7 in order | 1 2 3 4 5 6 7 |
| swap 2 and 3 | position 2 becomes a peak | 1 3 2 4 5 6 7 |
| swap 4 and 5 | position 4 becomes a peak | 1 3 2 5 4 6 7 |
| swap 6 and 7 | position 6 becomes a peak | 1 3 2 5 4 7 6 |
| check the count | 7 numbers | |
| check the values | each of 1..7 once | |
| check the signs | < > < > < > | |
| result | valid | |

3 things to see:

- **Each swap makes 1 peak and breaks nothing.** Before the swap at positions i and i + 1, the numbers from i on are still sorted. After it, the number at i is bigger than both neighbours, and the number at i + 1 is smaller than the next one. So the signs up to i + 1 are right, and the rest is still a clean rising run for the next swap. That is the whole proof.
- **The last number.** n = 7 is odd, so the last swap uses positions 6 and 7, and the signs end with >. For n = 8 the 8 stays in place and the signs end with <, as in example 3.
- **The check does not trust the build.** It counts, marks values in `seen`, and only then reads the signs. A bug in the loop, like `i += 1` instead of `i += 2`, would show up in the signs line.

In the player, the cells are the array, and the bright cell is the position the step works on. Before you press play, say what the array is after each swap.
