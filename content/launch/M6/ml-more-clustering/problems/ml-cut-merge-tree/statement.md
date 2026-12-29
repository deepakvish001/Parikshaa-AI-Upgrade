Get cluster labels from a merge tree, cutting it by height and by number of groups.

Calls `0` to `n - 1` each start as their own group. Then $n - 1$ joins follow. Join $i$ (from 0) joins the groups with ids `left[i]` and `right[i]`, `height[i]` apart, and makes group `n + i`. Heights never fall: `height[i] ≤ height[i + 1]`.

Stop earlier in two ways:

- **by height**: keep every join with height **at most** `line`;
- **by count**: keep the first joins, just so many that exactly `k` groups are left.

Each way numbers the groups by **first appearance**: call 0 is in group 0, and each new group met going through the calls gets the next free number.

**Write `cut_tree(n, left, right, height, line, k)`.** The three lists are arrays of length `n - 1` (empty when `n` is 1). **Return two arrays** of length `n`: the group numbers by height, then by count. Do not change the inputs.
