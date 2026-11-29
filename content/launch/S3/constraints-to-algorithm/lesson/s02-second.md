A judge machine runs a few billion very small machine steps per second. One C++ line like `sum += a[i]` becomes several of those steps, and each loop turn also checks and increases `i`. So contest programmers use a round number: **about 10^8 simple operations per second**. A simple operation is an addition, a comparison, an array read, or 1 turn of a tight loop.

With that number, turning a count into time is 1 division:

| Operations | Time at 10^8 per second |
|---|---|
| 10^6 | 10 ms |
| 10^7 | 100 ms |
| 10^8 | about 1 second |
| 10^9 | about 10 seconds |
| 10^10 | about 100 seconds |

So a 1-second limit gives you a budget of about 10^8 operations, and a 2-second limit about 2 · 10^8.

**Why it is only a rule of thumb.** The real speed can be off by 5 or 10 times, in both directions. 3 things move it:

- **Constant factors.** Big-O hides them. A loop with 1 addition per turn and a loop with a division, a `map` lookup and a function call per turn are both O(n). The second can be 20 times slower.
- **Memory access.** Reading an array in order is fast, because the CPU loads nearby values together. Jumping to random places in a big array, or following pointers through a tree, makes each step much slower.
- **Input and output.** Reading 10^6 numbers with slow I/O can take longer than the whole algorithm.

So treat 10^8 as a guide. Well below it is safe. Close to it is risky. Far above it fails.

**Worked example 1 (C++ and Java).** The program takes 7 cases, works out the operation count from the formula, turns it into milliseconds at 10^8 per second, and gives a verdict: "fits" up to 10^8, "tight" up to 3 · 10^8, "too slow" above that. n² at n = 10^5 needs about 100 seconds. n³ at n = 500 is tight: 1.25 · 10^8 steps, fine in C++ when the inner loop is tiny.
