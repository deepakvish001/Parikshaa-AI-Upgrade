## Problem

**For each of `t` wheels we get `n` cabin numbers, a step counter `k` that can be as big as `10^18`, and a direction, `L` or `R`. We must turn the array by `k` steps in that direction, in place and in `O(n)` time, with a function `rotateHuge(a, k, d)`.**

```text
Input                      Output
2                          7 3 8 6 4 9 1
7 999999999999999995 L     30 40 50 10 20
4 9 1 7 3 8 6
5 13 R
10 20 30 40 50
```

The first wheel has 7 cabins, and `999999999999999995 % 7 = 3`, so it only turns left by 3: the cabins `4 9 1` go to the end. The second wheel turns right by `13 % 5 = 3`: the cabins `30 40 50` come to the front.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `t` wheels. Each wheel is one array `a` of `n` numbers, one counter `k` and one letter `d`.
- **Left** by one step: every value moves one box towards box `0`, and `a[0]` goes to the end. `1 2 3 4 5` becomes `2 3 4 5 1`.
- **Right** by one step: every value moves one box towards the end, and `a[n - 1]` comes to the front. `1 2 3 4 5` becomes `5 1 2 3 4`.
- `k` can be **up to `10^18`**. That is far beyond what a 32-bit `int` can hold, and far beyond what any loop can count to.
- We change `a` **in place**. The function returns nothing; the harness prints `a` after each call.
- The whole input has at most `2 · 10^5` cabins, so we can afford a few passes over each array, but not `k` of them.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void rotateHuge(vector<int>& a, long long k, char d) {
    int n = a.size();
    // 1. make k small
    // 2. turn R into L
    // 3. rotate left in place
}
```

We do not know how to do step 3 yet. But we already see that the work splits into three small jobs, and that `k` comes in as a `long long`.

### Questions about the array

- Can a wheel have 0 cabins? **No**. `n` is at least 1.
- How many cabins at most? **`10^5` per wheel, `2 · 10^5` in total.**
- Can two cabins have the same number? **Yes**. We move positions, not values, so repeats need no special care.

### Questions about k

- Can `k` be 0? **Yes**. Then nothing moves.
- Can `k` be smaller than `n`? **Yes**.
- Can `k` be bigger than `n`? **Yes**, by a lot: up to `10^18`.
- Does `k` fit in an `int`? **No**. It needs `long long` in C++, `long` in Java, and `BigInt` in JavaScript. Python integers have no limit.

### Questions about the direction

- Which letters? **Only `L` and `R`.**
- Is `R` just `L` backwards? **Yes**, and we will make that exact soon.

### Questions about the numbers

- How big is a cabin number? **From 1 to 10^9.** That fits in a 32-bit `int`, and we never add numbers, we only move them.

### Questions about the output

- One line per wheel, single spaces. The harness does that for us.

> **Note:** Questions about the size of `k` are the most important ones here. One answer ("up to `10^18`") rules out both the slow loop and the 32-bit type.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 5, k = 2, L:   1 2 3 4 5  ->  3 4 5 1 2
```

**Why this example?** The simplest real case. `k` is small, so we can turn the wheel by hand: `2 3 4 5 1`, then `3 4 5 1 2`.

```text
n = 5, k = 2, R:   1 2 3 4 5  ->  4 5 1 2 3
```

**Why this example?** The same wheel and the same `k`, but the other way. It shows that `L` and `R` give different rows, so the direction can never be ignored.

```text
n = 5, k = 7, L:   1 2 3 4 5  ->  3 4 5 1 2
```

**Why this example?** `k` is bigger than `n`. After 5 steps the wheel is back at the start, and 2 more steps give the same row as `k = 2`.

```text
n = 1, k = 10^18, R:   42  ->  42
```

**Why this example?** One cabin. Every turn leaves it where it is. Our code must not divide by zero or loop forever.

We will hand run the sample wheel `4 9 1 7 3 8 6` with `k = 999999999999999995` and `L`, and then the wheel `10 20 30 40 50` with `k = 13` and `R`. Between them they cover a huge `k`, the reduction, and both directions.

Some observations:

- **A full turn changes nothing.** `n` steps bring every cabin back to its box. So `k` steps give the same row as `k % n` steps.
- **A right turn is a left turn the other way round.** Turning right by `s` and then left by `n - s` is a full turn. So a right turn by `s` equals a left turn by `n - s`. When `s = 0` that is a left turn by `n`, which is also nothing, so we write it as `(n - s) % n`.
- **A left turn by `s` swaps two blocks.** The first `s` values, call them block `A`, go to the end. The other `n - s` values, block `B`, move to the front, in their old order. So `A B` becomes `B A`.

The last observation is the one that will give us the fast, in-place method.

### Brute force

The first idea follows the story: turn the wheel one step at a time, `k` times.

```python
for _ in range(k):
    first = a[0]
    for i in range(n - 1):
        a[i] = a[i + 1]
    a[n - 1] = first
```

Let's run it on `1 2 3 4 5` with `k = 2`, starting from index `0`. Step 1 saves `1`, shifts to `2 3 4 5 5`, and writes `1` at the end: `2 3 4 5 1`. Step 2 saves `2` and gives `3 4 5 1 2`. Correct.

A right step is the mirror: save `a[n - 1]`, shift from the end down to box `1`, and write the saved value into box `0`.

This is correct, and it uses `O(1)` extra memory. But each step moves all `n` values, so the work is `k · n`. With `k = 10^18`, even `n = 1` is hopeless: a computer does about `10^8` to `10^9` simple steps per second, so `10^18` steps would take decades.

Let's use the first observation. We do not need `k` steps, only `s = k % n` steps, and `s < n`. That turns the brute force into `O(n^2)` in the worst case. Better, but with `n = 10^5` it is still `10^10` moves. Too slow.

**A faster idea with a copy.** The lesson gave a rule for where each value goes. A left turn by `s` sends the value in box `i` to box `(i - s + n) % n`. With a second array `b`, one loop does the whole rotation:

```python
s = k % n
if d == "R":
    s = (n - s) % n
b = [0] * n
for i in range(n):
    b[(i - s + n) % n] = a[i]
```

This is `O(n)` time. The `+ n` keeps the number from going negative before `%`, which matters in C++ and Java. But it needs a second array of `n` boxes, and the task asks us to change `a` in place. Can we swap the blocks `A` and `B` without a second array?

### Optimal

Here is the trick, built from the reverse in place that we already know. Write the array as two blocks, `A B`, where `A` is the first `s` values. We want `B A`.

1. Reverse block `A` alone. We get `A' B`, where `A'` means `A` backwards.
2. Reverse block `B` alone. We get `A' B'`.
3. Reverse the whole array. Reversing a whole row puts its last block first and turns each block around again. So `A' B'` becomes `B A`, with both blocks facing the right way.

That is the **three-reversal trick**. Each reversal is the two-pointer loop from the lesson, given its own two ends:

```python
def reverse_range(a, lo, hi):
    while lo < hi:
        tmp = a[lo]
        a[lo] = a[hi]
        a[hi] = tmp
        lo += 1
        hi -= 1


def rotate_huge(a, k, d):
    n = len(a)
    s = k % n
    if d == "R":
        s = (n - s) % n
    reverse_range(a, 0, s - 1)
    reverse_range(a, s, n - 1)
    reverse_range(a, 0, n - 1)
```

Let's run it by hand on the first sample wheel, `4 9 1 7 3 8 6` with `k = 999999999999999995` and `L`, starting from index `0`:

- Reduce: `n = 7` and `k % 7 = 3`, so `s = 3`. Block `A` is `4 9 1` (boxes `0` to `2`), block `B` is `7 3 8 6` (boxes `3` to `6`).
- Reverse boxes `0` to `2`: swap `4` and `1`; the `9` stays. Now `1 9 4 7 3 8 6`.
- Reverse boxes `3` to `6`: swap `7` and `6`, then `3` and `8`. Now `1 9 4 6 8 3 7`.
- Reverse all 7 boxes: swap `1` and `7`, `9` and `3`, `4` and `8`; the `6` stays in the middle. Now `7 3 8 6 4 9 1`.

That is the expected first line: `7 3 8 6` moved to the front and `4 9 1` went to the end.

Now the second wheel, `10 20 30 40 50` with `k = 13` and `R`:

- Reduce: `13 % 5 = 3`. A right turn by 3 is a left turn by `5 - 3 = 2`, so `s = 2`.
- Reverse boxes `0` to `1`: `20 10 30 40 50`.
- Reverse boxes `2` to `4`: `20 10 50 40 30`.
- Reverse all 5 boxes: `30 40 50 10 20`.

That is the expected second line. Let's check it the slow way: turning right three times gives `50 10 20 30 40`, then `40 50 10 20 30`, then `30 40 50 10 20`. The same.

What happens when `s = 0`? Then the first call is `reverse_range(a, 0, -1)`. Its loop test `0 < -1` is false, so it does nothing. The second call reverses the whole array, and the third reverses it back. The row is unchanged, which is right. With `n = 1`, `s` is always `0`, so a one-cabin wheel is safe too.

Let's recap what we found:

1. `s = k % n` makes the number of steps smaller than `n`.
2. `s = (n - s) % n` turns a right turn into a left turn.
3. Three reversals swap the blocks `A` and `B` in place.

Now some wrong turns worth seeing.

**Treating `R` like `L`.** If we forget step 2, the second sample wheel turns left by 3 and we print `40 50 10 20 30`. The expected line is `30 40 50 10 20`. **Lesson: a right turn by `s` and a left turn by `s` are different; only `s = 0` and `s = n / 2` happen to agree.** That is exactly why a test where they agree by luck is not enough, and our tests have many `R` wheels with other `s`.

**Reading `k` into a 32-bit `int`.** In Java, `in.nextInt()` calls `Integer.parseInt`, and `"999999999999999995"` does not fit, so the program stops with `NumberFormatException`. In C++, `cin >> k` with `int k` fails or keeps a wrong value, and every later answer is wrong. **Lesson: read the constraints first and pick the type from them. `10^18` needs 64 bits; it is below `2^63 - 1 ≈ 9.2 · 10^18`.** JavaScript has its own version of this trap: a `Number` holds integers exactly only up to about `9 · 10^15`, so our JavaScript code reads `k` as a `BigInt` and does `k % BigInt(n)` before turning the small result back into a `Number`.

**Taking `%` too late.** Some code first computes something like `n - k` and only then takes `% n`. With a huge `k`, `n - k` is a large negative number, and in C++ and Java the `%` of a negative number is negative. Reduce `k` first, while it is still non-negative, and only then subtract.

**Turning step by step "but with the reduction".** It is tempting to keep the one-step loop and just run it `k % n` times. It is correct, and for small wheels it passes. But with `n = 10^5` and `s` near `n`, it is `10^10` moves. **Lesson: making `k` small is only half the job; the rotation itself must also be `O(n)`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `k` a 64-bit type everywhere, from reading to `%`? Yes.
- Do we reduce with `k % n` before anything else? Yes, so `0 <= s < n`.
- Does `R` become `(n - s) % n`? Yes, and the outer `% n` keeps `s = 0` at `0`.
- Are the three ranges `0..s-1`, `s..n-1` and `0..n-1`, with no gap and no overlap between the first two? Yes.
- Does `reverseRange` do nothing when `lo >= hi`? Yes, so `s = 0` and `n = 1` are safe.
- Is the helper not called `reverse`? Yes. In C++ with `using namespace std`, our own `reverse` could clash with `std::reverse`, so we call it `reverseRange`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the reduction, the direction fix, and the three reversals, for both wheels.

[[visual:rotate-huge-dry-run]]

### What is the time complexity?

The reduction is `O(1)`. The first two reversals together touch each box once, and the third touches each box once more, so a wheel costs about `n` swaps in total: the time complexity is `O(n)` per wheel and `O(sum of n)` over the whole input, at most `2 · 10^5` cabins. It does not depend on `k` at all.

### What is the space complexity?

`O(1)` extra: `s`, two indexes inside `reverseRange` and one `tmp`. The copy method needed `O(n)` for the second array.

### Interesting observations

- The size of `k` stopped mattering the moment we wrote `k % n`. A problem that looks like it needs `10^18` steps needs fewer than `n`.
- Three reversals swap two blocks of **different** sizes in place. Swapping two blocks of the same size is easy with a loop of swaps; different sizes are what make this trick useful.
- A right turn by `s` could also be done directly: reverse the whole array first, then reverse `0..s-1` and `s..n-1`. Turning it into a left turn is simpler, because then there is only one version of the code to get right.
- Each value is moved at most twice, once in its block and once in the full reverse.

### Common mistakes

- Turning the wheel one step at a time, `k` times: far too slow.
- Reading `k` into a 32-bit `int`, or a JavaScript `Number`.
- Forgetting the direction: a right turn by `s` is a left turn by `(n - s) % n`, not by `s`.
- Reversing `0..s` and `s..n-1`, so box `s` belongs to both blocks.
- Naming your own C++ helper `reverse` or `swap`.

### Edge cases our tests check

`k = 0`, `k = n`, `k` a multiple of `n` (including `10^18` on a wheel of 4), `k = n - 1` to the right, `k` just past `2^31`, wheels of 1 and 2 cabins with a huge `k`, both directions on the same wheel, every number equal, `10^4` tiny wheels, and one wheel of `10^5` cabins.

### Interview follow-ups

- "Is one array a rotation of another?" Try to find where the second array starts inside the first one written twice; the reduction idea also tells you to try each `s` from `0` to `n - 1` only once.
- "Rotate a string by `k`." A string is an array of characters, so the same three reversals work.
- "Rotate many times, with different `k` and directions, and print only at the end." Keep one running total of left steps, `L` adding and `R` subtracting, reduce it `% n` (keeping it non-negative), and rotate once.

**Reflection links a new idea to an old one: a huge rotation is a small rotation in disguise (`k % n`), and a rotation in place is three reversals, each one the two-pointer loop we already know.**
