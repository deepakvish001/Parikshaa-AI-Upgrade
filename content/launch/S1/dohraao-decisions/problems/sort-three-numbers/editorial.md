## Problem

**3 whole numbers `a b c`, each from -10^9 to 10^9, and some may be equal. Print them in increasing order, using only `if` and swaps: no sort function and no loops.**

```text
Input:  42 -7 15
Output: -7 15 42
```

Every language has a sort function, and later in the course you will use it all the time. But here we want to see what sorting really is, in its smallest form: compare 2 boxes, and swap them if they are in the wrong order. With 3 numbers, exactly 3 such compare-swaps are enough. The question is which 3, and in what order. Leave one out, and 2 of the 6 possible orders come out wrong.

## Understand The Problem

**Input.** One line with 3 whole numbers `a b c`. The starter has already read them into 3 `int` boxes.

- Can the numbers be negative? **Yes.** -7 is smaller than 15, and -1000000000 is the smallest of all.
- Can 2 or all 3 numbers be equal? **Yes.** `5 5 -3` prints `-3 5 5`, and `7 7 7` prints `7 7 7`.
- Do we need `long long`? **No.** We only compare and move numbers. Nothing is added, so no value ever goes past 10^9.
- Must the output keep track of which box was which? **No.** Only the values matter.

**Output.** One line: the 3 numbers from smallest to largest, with a single space between them.

**Process.** Move the values between the boxes `a`, `b` and `c` until `a <= b` and `b <= c`. Then print `a b c`.

> **Note:** A swap needs a spare box. To swap `a` and `b`, write `t = a; a = b; b = t;`. Writing `a = b; b = a;` copies `b` into both boxes and loses the old `a` for good.

## Coming Up With The Solution

Think of 3 students standing in a line for a photo, to be arranged by height. You may only look at 2 neighbours at a time and ask them to swap places.

**Example 1:** `42 -7 15` → `-7 15 42`

Why this example? It is the first sample. Compare the first pair: 42 > -7, so swap, and the line is `-7 42 15`. Compare the second pair: 42 > 15, so swap: `-7 15 42`. Compare the first pair again: -7 > 15 is false, so nothing moves. Done.

**Example 2:** `5 5 -3` → `-3 5 5`

Why this example? It is the second sample, with a tie. First pair: 5 > 5 is false, no swap. Second pair: 5 > -3, swap: `5 -3 5`. First pair again: 5 > -3, swap: `-3 5 5`. Note that the third compare-swap did real work here.

**Example 3:** `3 2 1` → `1 2 3`

Why this example? The smallest number starts last. Its journey to the front needs 2 swaps, one in step 2 and one in step 3. Code without step 3 leaves it in the middle: `2 1 3`.

**Example 4:** `7 7 7` → `7 7 7`

Why this example? All equal. No comparison is true, nothing moves, and the output is right. A 6-case ladder that uses only `<` finds no case for it and prints nothing.

**Observations.**

- After the 1st compare-swap, `a <= b`.
- After the 2nd, `c` holds the largest of the 3. The largest number is "carried" to the end, like a bubble rising.
- The 2nd swap can put a smaller value into `b`, so `a <= b` may no longer hold. The 3rd compare-swap fixes the first pair once more.
- Using `>=` instead of `>` swaps 2 equal values. That changes nothing you can see, so both work. We use `>`, which skips the useless swap.

### Brute force

There are only 6 orders of 3 numbers. Try each one, and print the first order that never goes down:

```text
orders ← (a,b,c), (a,c,b), (b,a,c), (b,c,a), (c,a,b), (c,b,a)
FOR each order (x, y, z):
    IF x <= y AND y <= z:
        PRINT x y z
        STOP
```

It is easy to trust, because it checks the final shape directly. But it needs a loop and a list of orders, and with 4 numbers there would be 24 orders. It is our checker, not our solution.

### Optimal

```text
READ a, b, c
IF a > b: swap a, b
IF b > c: swap b, c
IF a > b: swap a, b
PRINT a, b, c
```

3 comparisons at most, 3 swaps at most, and every one of the 6 orders comes out right, with ties too.

**A wrong turn: only 2 compare-swaps.** Stopping after step 2 feels natural, since each pair was checked once. Let us test it on all 6 orders of `1 2 3`. The orders `1 2 3`, `1 3 2`, `2 1 3` and `3 1 2` come out right. The orders `2 3 1` and `3 2 1` both come out as `2 1 3`. So the bug hits exactly the 2 orders where the smallest number starts last.

> **Note:** When you think a short set of `if`s is enough, test every order of 3 different numbers. There are only 6, and they find a missing step in a minute.

**Another wrong turn: a swap without a spare box.** `if (a > b) { a = b; b = a; }` does not swap. After `a = b`, both boxes hold the old `b`. For `8 2 5`, the output has 2 two times, and 8 is lost.

**A third wrong turn: 6 cases with `<` only.** Writing one `else if` for each of the 6 orders, like `a < b && b < c`, looks thorough. But with strict `<`, an input like `9 9 4` matches no case, and with no final `else`, nothing is printed. Use `<=`, or better, use the 3 swaps.

## Writing The Solution

Check these before you submit:

- Are there exactly 3 compare-swaps, on the pairs (a, b), (b, c), (a, b)?
- Does every swap use a spare box?
- Does every swap stay inside its `if` block, with braces?
- Is the output on one line with single spaces?
- Did you test `3 2 1`, `2 3 1` and `7 7 7`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `42 -7 15`.

[[visual:sort-dry-run]]

| Step | a | b | c | what happened |
|---|---|---|---|---|
| read | 42 | -7 | 15 | – |
| swap1 | -7 | 42 | 15 | 42 > -7, swapped |
| swap2 | -7 | 15 | 42 | 42 > 15, swapped |
| swap3 | -7 | 15 | 42 | -7 > 15 is false, no swap |

The largest value, 42, moved to `c` in 2 swaps. The 3rd check found the first pair already in order.

**What is the time complexity?** O(1): exactly 3 comparisons and at most 3 swaps, whatever the numbers. The brute force checks up to 6 orders, which is also O(1), but does more work.

**What is the space complexity?** O(1): 3 boxes and 1 spare box.

**Interesting observations.**

- These 3 compare-swaps are bubble sort for 3 numbers. Bubble sort on `n` numbers repeats the same idea with loops.
- Another way: find the smallest and the largest with `if`s, and the middle is `a + b + c - min - max`. With values up to 10^9 the sum can pass the `int` limit, so you would need `long long` for that sum. The swap way never adds anything.
- The pairs (a, b), (a, c), (b, c) in that order also work. Try to see why.

**Common mistakes.**

- Leaving out the 3rd compare-swap.
- Swapping without a spare box.
- A 6-case ladder with strict `<` and no `else`.
- Comparing the wrong pair in step 2, like (a, c), and never moving `b`.
- Writing `else if` for steps 2 and 3, so only 1 swap can ever happen.

> **Note:** Ties are the edge here. Test `5 5 -3`, `9 9 4`, `1 3 1` and `7 7 7` besides the 6 orders of 3 different numbers.

**Related problems.** `bank-interest-tiers` is an ordered ladder where the order of the rungs matters, just as the order of the swaps matters here. `time-gap-minutes` turns 2 times into minutes and decides if the end is on the next day.

**Interview follow-up.** How many compare-swaps do 4 numbers need, without loops? 5 are enough if you pick the pairs well: (a, b), (c, d), (a, c), (b, d), (b, c). Check it on a few orders. Fixed lists of compare-swaps like this are called sorting networks.

**To sort 3 values with `if`s only, compare-swap (a, b), then (b, c), then (a, b) again, always swap through a spare box, and test every order and every tie.**
