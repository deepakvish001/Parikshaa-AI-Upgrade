Big-O keeps the shape of the count and throws away the details. 4 rules do almost all the work.

**Rule 1: drop constant factors.** 3n + 3 becomes O(n). 5n becomes O(n). n/2 becomes O(n). The factor changes with the computer and the way you count, so we ignore it.

**Rule 2: keep only the fastest-growing term.** n² + 100n + 7 becomes O(n²). At n = 10^5, n² is 10^10 and 100n is 10^7: the smaller term is 0.1% of the total. For large n it simply does not matter.

**Rule 3: loops one after another add.** A loop of n steps, then another loop of n steps, is n + n = 2n, so O(n). A loop of n steps followed by a double loop of n² steps is O(n + n²) = O(n²). When 2 inputs have different sizes, keep both: reading n numbers and then m queries is O(n + m).

**Rule 4: loops inside loops multiply.** If the outer loop runs n times and the inner loop runs m times for each of them, the inner body runs n · m times. 2 nested loops up to n give O(n²). But multiply what the inner loop **really** does:

- An inner loop of fixed size, say 5, gives 5n: still O(n).
- An inner loop that starts at i gives n + (n − 1) + … + 1 = n(n + 1)/2, which is still O(n²).

From the last chapter, 4 loop shapes are worth knowing by heart:

| Loop | Steps | Big-O |
|---|---|---|
| `i` doubles: `i = 1, 2, 4, …` while `i ≤ n` | ⌊log₂ n⌋ + 1 | O(log n) |
| `m` halves: `m = n, n/2, n/4, …` while `m > 0` | ⌊log₂ n⌋ + 1 | O(log n) |
| `i` grows while `i · i ≤ n` | ⌊√n⌋ | O(√n) |
| `i` from 1 to n, `j` over multiples of `i` | about n ln n | O(n log n) |

The doubling and halving loops are log n because log₂ n is the number of times you can halve n. The multiples loop is n/1 + n/2 + … + n/n, the harmonic sum from the last chapter.

> **Note:** Big-O is an upper bound on growth. "This loop is O(n²)" means: for large n, the steps are at most some constant times n². When we say the Big-O of code, we mean the tightest such bound we can show.

**Worked example 2 (C++ and Java).** With n = 1000 the program counts 4 shapes: 2 loops in a row (2000), a full double loop (1000000), a double loop where `j` starts at `i` (500500) and a double loop with an inner loop of size 5 (5000). Rule 3 and rule 4 predict each number.
