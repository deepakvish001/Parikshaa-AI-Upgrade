The three parts can be anything that makes sense:

- **Down:** `for (int i = n; i >= 1; i--)` goes n, n − 1, …, 1. The condition flips to `>=` and the change to `--`.
- **Step:** `for (int i = 0; i <= n; i += 5)` goes 0, 5, 10, … up to the last value not above n.
- **From any start:** `for (int i = 10; i <= 20; i++)`.

Example 2 does the first two for n = 20. The second line is `0 5 10 15 20`: 20 is included because `20 <= 20`.

**The trap:** a condition that is never false. `for (int i = 1; i != 10; i += 2)` goes 1, 3, 5, 7, 9, 11, … and skips 10 forever. Prefer `<` or `<=` over `!=` for loop conditions; they stop even if the step jumps past the end.
