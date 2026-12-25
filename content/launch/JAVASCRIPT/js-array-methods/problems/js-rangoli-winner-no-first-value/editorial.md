## Problem

**Which entry wins each lane, and how do you report an empty lane with a `TypeError`?**

```text
Input      Output
1          chitra 9
3
asha 3
bela 7
chitra 9
```

The scores are 3, 7 and 9, so the best moves from asha to bela to chitra, and chitra wins with 9.

## Understand The Problem

- A score may be negative.
- An empty lane must end in a `TypeError`, not in a made-up entry.

> **Note:** the register offers `reduce` only.

## Coming Up With The Solution

### Example 1: three entries

Take scores `-6`, `-1`, `-1` for u, v and w. Without a first value, `best` starts as u and the function is first called with v. Since -1 beats -6, v becomes the best. Then w has -1, which is not higher than -1, so v stays. The winner is v.

**Why this example?** it shows a negative winner and a tie.

### Brute force

Put the entries in an array, sort by score keeping the order of equal ones, and take the first. It costs sorting work to find one item.

### Optimal

Call `reduce` with only the function. The first entry becomes the starting best, and every later entry replaces it only when its score is strictly higher, so ties stay with the earlier one. When there is no entry, `reduce` has nothing to start from and throws a `TypeError` by itself, which is what the statement asks. No sentinel value is needed, so no score range can break it.

## Writing The Solution

Read the input, call `champion`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(1).

Common mistake: passing a first value such as a score of 0. It wins over negative entries, and an empty lane no longer throws.

**Leave out the first value only when the first item is a fair start and an empty list really is an error.**
