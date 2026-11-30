Keep the array 1-based for now: the values are `a[1]` to `a[n]`. Make a new array `pre` of size `n + 1`:

- `pre[0] = 0`. It is the sum of no elements.
- `pre[i] = pre[i-1] + a[i]` for `i` from 1 to `n`.

So `pre[i]` is the total of the first `i` elements: `a[1] + a[2] + ... + a[i]`. Each new entry reuses the one before it. The whole array takes 1 pass: O(n) time and O(n) extra memory.

Take Meena's tea stall. She writes down the cups she sold on 8 days:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| a[i] | - | 12 | 9 | 15 | 7 | 20 | 11 | 8 | 14 |
| pre[i] | 0 | 12 | 21 | 36 | 43 | 63 | 74 | 82 | 96 |

Read `pre` like the meter in a taxi. It only counts up as the trip goes on. `pre[5] = 63` means 63 cups were sold in the first 5 days. `pre[8] = 96` is the total for all 8 days.

Why keep the extra `pre[0]`? It removes a special case. Without it, a range that starts at day 1 needs its own `if`. With it, every range uses the same formula, as the next section shows.

2 small facts help you check your work. First, `pre[n]` is the total of the whole array. Second, if all values are 0 or more, `pre` never goes down. If `pre` goes down on such data, there is a bug in your loop.

C++ can also build it with `partial_sum` from `<numeric>`, and Java has `Arrays.parallelPrefix`. Write the loop yourself first, so you know exactly what the library does. The loop is 1 line in both languages.

> **Note:** `pre` has `n + 1` entries, not `n`. Making it size `n` is a common crash, because `pre[n]` is then out of bounds.
