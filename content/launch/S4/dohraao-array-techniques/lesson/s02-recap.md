Here is the whole module on one page. Each line is one chapter: what the tool does and what it costs.

| Chapter | The tool in 1 line | Cost |
|---|---|---|
| Prefix sums | `pre[i + 1] = pre[i] + a[i]`; the sum of `a[l..r]` is `pre[r + 1] - pre[l]` | O(n) build, O(1) per query |
| 2D prefix and difference arrays | a rectangle sum from 4 corners; a range update as `+c` at `l` and `-c` at `r + 1` | O(nm) build, O(1) per query or update |
| Subarrays and Kadane | best total of a contiguous stretch: extend the run, or start fresh when it went negative | O(n) |
| Two pointers | `l` and `r` move toward each other on sorted data, or slow and fast move the same way | O(n) |
| In-place tricks | a write pointer, reversals, swaps and marks inside the array itself | O(n), O(1) extra |
| Fixed window | add the new value, remove the one that left; every window of length k | O(n) |
| Variable window | grow with `r`, shrink with `l` while the window breaks the rule | O(n) |
| Matrix patterns | 4 boundaries for a spiral, transpose + reverse to turn, start at a corner to search | O(nm) |

Two ideas sit under all of them.

1. **Reuse work.** A brute force adds the same numbers again and again. A prefix sum, a window and Kadane each keep a running value, so every element is touched O(1) times.
2. **Throw away what can never help.** Two pointers drop a whole row of pairs with 1 compare. A window drops a left end for good once it is too big.

> **Note:** Every tool here is O(n) or O(nm). If your first idea has 2 nested loops over the same array, ask which of these 8 tools removes the inner loop.
