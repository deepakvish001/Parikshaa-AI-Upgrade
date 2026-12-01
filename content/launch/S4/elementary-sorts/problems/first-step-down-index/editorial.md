## Problem

**Given `n` integers `a[1..n]`, print the first position `i` where `a[i] > a[i + 1]`, or 0 if there is no such position, that is, if the list is already non-decreasing.**

```
Input:
8
-3 0 0 4 9 7 12 15

Output:
5
```

The pairs `-3, 0`, `0, 0`, `0, 4` and `4, 9` are all in order. The pair at position 5 is `9, 7`, and 9 is greater than 7. That is the first step down, so we print 5.

This is the check every sort ends with. After bubble, selection or insertion sort, you want to be sure the list really is sorted. And if it is not, the first place where it breaks is the best clue for debugging.

## Understand The Problem

Let's not jump to code. Let's first be clear about what "sorted" means here.

**Non-decreasing** means every value is at most the value right after it: `a[1] ≤ a[2] ≤ ... ≤ a[n]`. Equal neighbours are allowed. So `2 2 5` is non-decreasing, and only a pair where the left value is **strictly greater** breaks the order.

Break the statement into parts:

- **A step down is a pair of neighbours.** Position `i` means the pair `a[i]`, `a[i + 1]`. So `i` goes from 1 to `n - 1`, never to `n`.
- **We want the first one.** If there are 3 step downs, the one with the smallest `i` is printed.
- **0 means "already sorted".** Position 0 does not exist, so 0 can never be confused with a real step down.
- **Positions are 1-based.** Even if your array starts at index 0 inside the code.

The shape of the solution:

```
read a -> walk the neighbour pairs from the left -> first pair with left > right -> print its i, or 0
```

> **Note:** In an interview, say the exact condition out loud before you code: "a step down is `a[i] > a[i + 1]`, strictly greater". Half of the wrong answers to this task come from that one symbol.

### Questions about the input

- How many values? **From 1 to 5 · 10^4.** With `n = 1` there is no pair at all.
- How big is a value? **From -10^9 to 10^9.** It fits in an `int`, and we never add values, we only compare them, so no 64-bit type is needed.
- Can values repeat? **Yes.** Repeats are allowed and are not step downs.

### Questions about the output

- Is there always an answer? **Yes:** a position, or 0.
- Can 2 answers be right? **No.** "The first" picks exactly one position.

## Coming Up With The Solution

Let's try a few lists by hand.

**Example 1:** `-3 0 0 4 9 7 12 15` → 5.

**Why this example?** It has a pair of equal values before the step down, and good pairs after it. A checker that treats equal values as wrong stops too early, at 2.

**Example 2:** `2 2 5 5 5 8` → 0.

**Why this example?** It is sorted, with many repeats. It checks that the answer 0 comes out when the walk finds nothing.

**Example 3:** `10 4 6 1 8` → 1.

**Why this example?** It has 2 step downs, at 1 and at 3. Only the first counts. It also puts the answer at position 1, where a 0-based index would print 0, the answer for a sorted list.

Let's walk Example 1 from the start:

- `i = 1`: `-3 ≤ 0`, fine.
- `i = 2`: `0 ≤ 0`, fine. Equal is allowed.
- `i = 3`: `0 ≤ 4`, fine.
- `i = 4`: `4 ≤ 9`, fine.
- `i = 5`: `9 > 7`. Step down. Answer 5, and we stop.

### Brute force

The most literal reading of "where does the list stop being sorted?" is: for every length, check whether that much of the list is sorted. For `i = 1, 2, ..., n - 1`, take the first `i + 1` values, sort a copy, and compare it with the original. The first prefix that is not already sorted must end with a step down at `i`, because the shorter prefix before it was sorted.

```
for i = 1 to n - 1:
    p = a[1..i+1]
    if sorted(p) != p: print i, stop
print 0
```

This is correct, but each check sorts up to `n` values. For a sorted list of 5 · 10^4 values it does about `n² log n / 2`, roughly 2 · 10^10 steps. Far too slow, and it repeats the same work again and again: every prefix contains the one before it.

Now the tempting wrong turn. "Sort a copy once and find the first position where the copy and the list differ." That sounds like the same thing. **But this gives the wrong answer!** Try `2 2 1`. The sorted copy is `1 2 2`, and the first difference is at position 1. But `2 ≤ 2` is fine; the real step down is at position 2, the pair `2, 1`. The first difference with the sorted list tells you where a value is out of its final place, not where the order first breaks.

> **Note:** Two questions that sound alike can have different answers. "Where is the first value that is not in its sorted place?" and "where is the first pair out of order?" differ on `2 2 1`. Test your idea on a 3-value case where they could differ.

### Optimal

Look at what the brute force really learns. Prefix 1..i was sorted, and we add 1 value. The new prefix is sorted exactly when the new value is at least the old last one: `a[i] ≤ a[i + 1]`. So we only need to compare each value with its right neighbour, once, from the left, and stop at the first pair with `a[i] > a[i + 1]`.

```cpp
int ans = 0;
for (int i = 1; i < n; i++) {
    if (a[i] > a[i + 1]) {  // strictly greater
        ans = i;
        break;              // the first one, so stop
    }
}
```

```java
int ans = 0;
for (int i = 1; i < n; i++) {
    if (a[i] > a[i + 1]) {  // strictly greater
        ans = i;
        break;              // the first one, so stop
    }
}
```

Both use a 1-based array `a[1..n]`, so the printed `i` needs no conversion. The loop ends at `i = n - 1`, because the last pair is `a[n - 1], a[n]`; going to `i = n` would read `a[n + 1]`, outside the list. For `n = 1` the loop does not run at all and 0 is printed.

For this task the brute force and the optimal give the same answer; the optimal is just the brute force with the repeated work removed. Each pair is looked at once.

## Writing The Solution

Sanity checks first:

- Is the condition `a[i] > a[i + 1]`, not `>=`?
- Does the loop stop at the first step down?
- Does the loop go only to `n - 1`?
- Is the printed position 1-based?
- Is 0 printed when nothing is found, including `n = 1`?

[[code-tabs]]

C++, Java and C keep the values in a 1-based array of size `n + 1`. Python and JavaScript use the 0-based list and compare `a[i - 1]` with `a[i]` for `i = 1 .. n - 1`, which is the same pair as positions `i` and `i + 1`. Java reads the numbers with the `In` reader, which is fast for 5 · 10^4 values.

## Testing / Reflection

Let's run the code on Example 1 and watch the checker walk the pairs until the first step down.

[[visual:step-down-dry-run]]

The 4 pairs before position 5 pass, including the equal pair `0, 0`. At position 5 the checker finds `9 > 7` and stops without looking at `7, 12` or `12, 15`.

**Time complexity:** O(n). At most `n - 1` comparisons, about 5 · 10^4, against about 2 · 10^10 for the brute force.

**Space complexity:** O(n) to hold the list. You can also compare each value with the previous one while reading and keep only 1 number, which is O(1).

Interesting observations:

- **Sorted is a local property.** A list is non-decreasing exactly when every neighbour pair is in order. You never need to compare values that are far apart.
- **The early stop is free speed.** The answer cannot change after the first step down, so the walk ends there.
- **Bubble sort's early stop uses the same fact.** A pass with no swap means no neighbour pair is out of order, which is this check returning 0.

Common mistakes:

- `>=` instead of `>`: equal neighbours are reported as a step down.
- Printing the 0-based index: every answer is 1 too small, and a step down at position 1 prints 0.
- No `break`: the last step down overwrites the first one.
- A loop to `i < n` in a 0-based array that reads `a[i + 1]`: one step past the end.

Edge cases the tests cover: `n = 1`, 2 values in both orders, all equal values, a strictly decreasing list, the step down at the very last pair, negative values, a long run of equal values right before the step down, and lists with many step downs after the first one.

Interview follow-ups:

- **What if the list should be non-increasing?** Flip the condition to `a[i] < a[i + 1]`.
- **What if you must report every step down?** Remove the `break` and print each `i`; the count of them tells how "broken" the output is.
- **What if strictly increasing is required?** Then equal neighbours are also a fault: the condition becomes `a[i] >= a[i + 1]`.

**A list is sorted when every neighbour pair is in order, so check neighbours, use the strict sign, and stop at the first fault.**
