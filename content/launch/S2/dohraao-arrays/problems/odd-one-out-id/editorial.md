## Problem

**We get a log of `n` badge scans. Every badge appears exactly twice, except one badge that appears once. We must print that one badge.**

```text
Input                          Output
7                              990
4102 815 990 4102 77 815 77
```

Badges 4102, 815 and 77 each appear twice. Badge 990 appears only once, so that candidate is still inside.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. "How many times does each value appear" is a question about counting, and the values here are small enough to be indexes.

Let's break the statement into its **key parts**:

- We get **one log** of `n` scans, in **no order**.
- A badge is a number from **1 to `10^6`**. Note the top: `10^6` itself is a real badge.
- Every badge appears **exactly twice**, except **exactly one** badge, which appears **once**.
- We print that **badge number**, not its position in the log.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read n, then n badge numbers
    // count how many times each badge appears
    // print the badge whose count is odd
    return 0;
}
```

### Questions about the input

- Can the log be empty? **No**. `n` is at least 1, and it is always odd.
- Is the log sorted? **No**. The two scans of a badge can be far apart.
- Can a badge appear 3 or 4 times? **No**. Only once or twice.
- What is the largest badge? **`10^6`**.

### Questions about the output

- One number. There is always exactly one answer.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5 5 2          ->  2
```

**Why this example?** It is the smallest log with a pair. The lone badge sits at the end.

```text
1 2 3 4 3 2 1  ->  4
```

**Why this example?** The lone badge sits in the middle, and every other badge is far from its partner. Looking only at neighbours does not work.

```text
1 1000000 1    ->  1000000
```

**Why this example?** The answer is the largest badge allowed. A count array that is one box too short crashes here.

Some observations:

- Badges are **at most `10^6`**. That is small enough to give every badge its own box: `cnt[badge]`.
- After counting, every box holds 0, 1 or 2. Exactly one box holds 1.
- "Holds 1" and "holds an odd number" are the same here. Checking `cnt[badge] % 2 == 1` also works if the story changes to "every badge appears an even number of times".

### Brute force

For every scan, walk the whole log again and count how often that badge appears:

```python
for k in range(n):
    times = 0
    for j in range(n):
        if ids[j] == ids[k]:
            times += 1
    if times == 1:
        print(ids[k])
        break
```

This is correct, but for `n = 99999` it can take about `10^10` steps. Far too slow.

### Optimal

Make a count array with **`10^6 + 1`** boxes, so that box `10^6` exists. For every scan, add 1 to `cnt[badge]`. Then walk `badge = 1, 2, ..., 10^6` and return the first badge whose count is odd.

Let's run it by hand on the first sample, starting from scan 0:

- Scan 0: badge 4102, `cnt[4102] = 1`.
- Scan 1: badge 815, `cnt[815] = 1`.
- Scan 2: badge 990, `cnt[990] = 1`.
- Scan 3: badge 4102 again, `cnt[4102] = 2`.
- Scan 4: badge 77, `cnt[77] = 1`.
- Scans 5 and 6: `cnt[815] = 2`, `cnt[77] = 2`.
- Walk the boxes: 77 has 2, 815 has 2, 990 has 1. The answer is 990.

A wrong turn worth seeing: we write `int[] cnt = new int[1000000]` because "badges go up to a million". Its boxes are numbered 0 to 999999. On the second sample, `cnt[1000000]++` throws an exception in Java (in C++ it silently writes outside the array). **Lesson: an array for values up to `M` needs `M + 1` boxes. Check the top value against the size every time.**

> **Note:** Bonus idea. XOR has two useful rules: `x ^ x = 0` and `x ^ 0 = x`, and the order does not matter. So if we XOR all `n` scans, every pair cancels and only the lone badge is left. This needs no array at all. The count array is the tool to remember; XOR is a neat trick for this exact shape.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the array have `10^6 + 1` boxes? Yes.
- Do we add with `+= 1` for every scan? Yes.
- Do we test the **count** (`cnt[badge] % 2`), not the badge number? Yes.
- Do we print the badge number, not a position? Yes.
- In C++, is the big array global, so it does not overflow the stack and starts at zero? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each scan fills one box, and the walk stops at the only box with an odd count.

[[visual:odd-one-out-id-dry-run]]

### What is the time complexity?

Counting is one step per scan, and the walk visits `10^6` boxes once, so the time complexity is `O(n + 10^6)`. The XOR trick is `O(n)`.

### What is the space complexity?

`O(10^6)` for the count array, about 4 MB. XOR needs `O(1)`.

### Interesting observations

- When values are small, a value can be an index. That turns "how often" into one array access.
- The size of a count array comes from the **largest value**, not from `n`.
- An odd count is a sharper test than "count is 1", and it costs the same.

### Common mistakes

- An array of size `10^6`, so badge `10^6` has no box.
- Checking `badge % 2 == 1` instead of `cnt[badge] % 2 == 1`.
- Printing the position of the lone scan instead of the badge number.

### Edge cases our tests check

A log of one scan, the lone badge first, last or in the middle, pairs back to back, the lone badge equal to 1 or to `10^6`, and logs where smaller odd badges are paired but the answer is even.

### Interview follow-ups

- "Badges go up to `10^18`." A count array is impossible; XOR still works.
- "Two badges appear once." XOR gives `a ^ b`; one set bit of it splits the badges into two groups, each XORed alone.

**Reflection links a new idea to an old one: this is the count array from the frequency chapter, sized by the largest value, with XOR as a bonus shortcut.**
