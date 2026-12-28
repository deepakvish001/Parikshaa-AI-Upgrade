A program joined $n$ bird calls into bigger and bigger groups. At first every call is a group of its own, with ids `0` to `n - 1`. Then the program did $n - 1$ joins, one after the other. Join number $i$ (counted from 0) has three values:

- `left[i]` and `right[i]`: the ids of the two groups that were joined
- `height[i]`: how far apart they were

The group made by join $i$ gets the id `n + i`. The heights never fall: `height[i] ≤ height[i + 1]`.

The program went on until only one group was left, which is too far. We want to stop it earlier, in two ways:

- **by height**: keep every join whose height is **at most** `line`, forget the others
- **by count**: keep the first joins of the list, just so many that exactly `k` groups are left

Each way gives the calls `0` to `n - 1` a group number. Numbers go by **first appearance**: call 0 is in group 0. Going on through the calls, whenever a call is in a group not seen before, that group gets the next free number.

**Write `cut_tree(n, left, right, height, line, k)`.** The three lists are arrays of length `n - 1` (empty when `n` is 1). Return two arrays of length `n`: the group numbers by height, then by count. Do not change the inputs.

The program around your function reads the cases and prints the results.
