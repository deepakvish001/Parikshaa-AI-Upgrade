## Problem

**A box of `n` laddoos is split into boxes of `floor(n / 2)` and `ceil(n / 2)` until every box holds 1. Count every box ever made, the first one included.**

```text
Input    Output
5        1
1        3
2        5
3        9
5        11
6
```

A box of 3 becomes 1 and 2, and the 2 becomes 1 and 1: five boxes. A box of 1 is never split: one box.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the two questions that matter are "what exactly do we count?" and "how big can the answer get?"

Let's break the statement into its **key parts**:

- Every order starts with **one box** of `n` laddoos.
- A box with more than 1 laddoo makes **two new boxes**.
- We count **every box ever made**: the first box, the middle boxes and the boxes of 1.
- For `n = 1` the answer is **1**, not 0.
- `n` can be **2 · 10^9**, so we cannot split boxes one by one.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countBoxes(long long n) {
    // base case: n == 1, this box is the only box
    // otherwise: this box + the boxes from its two halves
}
```

We don't know every line yet. But we know it takes one number and returns a count, and the count can be big.

### Questions about the input

- Can `n` be 1? **Yes**, and the answer is 1.
- How big is `n`? **Up to 2 · 10^9.** That still fits in an `int`.
- How many orders? **Up to 1000.**

### Questions about the output

- Is the answer always bigger than `n`? **Yes** for `n > 1`: the boxes of 1 alone are `n` boxes.
- Does the answer fit in an `int`? **No.** For `n = 2 · 10^9` it is `3999999999`.

> **Note:** The input fits in 32 bits and the output does not. Always ask how big the value you **print** is, not only the value you read.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  [1]                         ->  1 box
```

**Why this example?** It is the base case. Nothing is split, so the first box is the only box.

```text
n = 3   ->  [3] -> [1] [2] -> [1] [1]    ->  5 boxes
```

**Why this example?** The split is uneven: `floor(3 / 2) = 1` and `ceil(3 / 2) = 2`. Only one half splits again.

```text
n = 6   ->  [6] -> [3] [3] -> each [3] makes 5 boxes  ->  1 + 5 + 5 = 11
```

**Why this example?** It uses an answer we already know. We don't have to draw the boxes of 3 again.

Let's draw the full recursion tree for `n = 5`. Each line is one call, so one box:

```text
boxes(5)
  boxes(2)
    boxes(1)
    boxes(1)
  boxes(3)
    boxes(1)
    boxes(2)
      boxes(1)
      boxes(1)
```

Nine lines, nine boxes. Five of them are leaves, the boxes of 1. Four are inner boxes that were split.

Some observations:

- The answers so far are 1, 3, 5, 9, 11 for `n` = 1, 2, 3, 5, 6. Each one is **2n − 1**.
- The leaves are always `n` boxes of 1, because no laddoo is ever lost.
- Every split turns one box into two, so it adds exactly one leaf. To go from 1 leaf to `n` leaves we need `n − 1` splits, so `n − 1` inner boxes.
- Leaves plus inner boxes: `n + (n − 1) = 2n − 1`.

### Brute force

The direct idea is to follow the rule with recursion:

```python
def count_boxes(n):
    if n == 1:
        return 1
    a = n // 2
    b = n - a
    return 1 + count_boxes(a) + count_boxes(b)
```

It is correct. The depth is small: the box size halves at every level, so about 32 levels for `2 · 10^9`. But the **number of calls** is the number of boxes, `2n − 1`. For `n = 2 · 10^9` that is almost `4 · 10^9` calls, many seconds even in C++. The rule to remember: **time = calls × work per call**, and here the calls are the problem.

### Optimal

Let's use the **leap of faith**. We don't follow the calls down. We assume the two smaller calls already return the right answer, and we only check the combine step.

Our guess is `countBoxes(k) = 2k − 1` for every `k`. Let's prove it.

- **Base case:** `countBoxes(1) = 1 = 2 · 1 − 1`. True.
- **Step:** take `n > 1` with halves `a` and `b`, where `a + b = n`. Both are smaller than `n`, so by faith they follow the guess. Then

```text
countBoxes(n) = 1 + (2a - 1) + (2b - 1)
              = 2(a + b) - 1
              = 2n - 1
```

The guess holds for `n` too. This is **induction**: the leap of faith is exactly the step "assume it for the smaller ones". So the whole tree has `2n − 1` calls, and we can print `2n − 1` with no recursion at all.

A wrong turn worth seeing: "every laddoo ends in its own box, and every split makes 2 new boxes, so the answer is `2n`". Try `n = 2`: one split, 2 new boxes, plus the first box, is 3, not 4. **Lesson: test the formula on the smallest cases before you trust it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `n = 1` give **1**? Yes: `2 · 1 − 1 = 1`.
- Is the answer a **64-bit** number? Yes. In C++ write `2 * n - 1` with `n` already a `long long`; with an `int n` the product overflows before it is stored.
- Is there any loop over the boxes? No. Each order is `O(1)`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the base case for `n = 1`, then the formula for each other order.

[[visual:laddoo-boxes-dry-run]]

### What is the time complexity?

The time complexity is `O(1)` per order, so `O(t)` in all. The brute force is `O(n)` per order, because it makes `2n − 1` calls.

### What is the space complexity?

`O(1)`. The brute force needs `O(log n)` stack frames, about 32, which is small.

### Interesting observations

- The tree is **deep only `log n` levels** but has **`2n − 1` nodes**. Depth and number of calls are two different questions.
- The shape of the split does not matter. Any rule that splits one box into two non-empty boxes gives `2n − 1`.

### Common mistakes

- Printing `2n`: one box too many.
- Keeping the answer in an `int`: for `n > 2^30` it wraps to a negative number.
- Running the recursion on big `n`: correct, but billions of calls.

### Edge cases our tests check

`n = 1`, powers of two, odd `n`, the values around `2^30` where the answer leaves the `int` range, and `n = 2 · 10^9`.

### Interview follow-ups

- "Split into three boxes instead of two?" Each split adds two leaves, so count again with the same leap of faith.
- "How many boxes hold exactly 2 laddoos at some point?" Draw the tree for a few `n` and look.

**Reflection: draw the tree to see the calls, then take the leap of faith to count them without making them.**
