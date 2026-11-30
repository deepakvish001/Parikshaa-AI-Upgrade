## Problem

**We get a line of `n` roll numbers and a group size `k`. We cut the line into blocks of `k` boxes from the front, and the last block may be shorter. We must reverse every block in place, the short one too, using a function `reverseBlocks(a, k)` and a helper `reverseRange(a, left, right)`.**

```text
Input                       Output
8 3                         13 12 11 16 15 14 18 17
11 12 13 14 15 16 17 18
```

The blocks are `11 12 13`, `14 15 16` and the short block `17 18`. Each one turns around: `13 12 11`, `16 15 14` and `18 17`. The blocks stay in their places; only the order inside each block changes.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. A problem that looks like "just reverse" often hides its real test at the edges: here, the last block and a `k` that is bigger than `n`.

Let's break the statement into its **key parts**:

- We get `n` **roll numbers** from the front of the line to the back, and a **group size `k`**.
- The blocks are cut **from the front**: boxes `0` to `k - 1`, then `k` to `2k - 1`, and so on. This is important: we do not cut from the back.
- The **last block may be shorter** than `k`, and it is **reversed too**. This is the trap of the problem.
- We change the array **in place**. The harness prints `a` after our function returns.
- The **blocks do not move**. Block 1 is still first and block 2 is still second. Only the inside of each block is reversed.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void reverseRange(vector<int>& a, int left, int right) {
    // reverse only a[left..right], with two pointers
}

void reverseBlocks(vector<int>& a, int k) {
    // for every block: find its first and last box, then call reverseRange
}
```

We don't know the bodies yet. But we know the plan has two layers: a small tool that reverses **one range**, and a loop that decides **which ranges**. Both functions take `a` by reference (`&`) because they change the caller's line. Splitting the work like this is the same habit as `maxOfTwo` inside `maxOfThree`: one function, one job.

### Questions about the line

- Can the line be empty? **No**. There is at least 1 student.
- How long can it be? **Up to 10^5 students.**
- Can two roll numbers be equal? **Yes**. Every box moves with its value, so equal values need no special care.
- How big is a roll number? **From 1 to 10^6.** An `int` is enough: we only move numbers, we never add them.

### Questions about `k`

- Can `k` be `1`? **Yes**. Then every block has one box, and reversing one box changes nothing. The answer equals the input.
- Can `k` be equal to `n`? **Yes**. Then there is one block, the whole line, and the answer is the whole line reversed.
- Can `k` be bigger than `n`? **Yes**, up to `10^5` while `n` can be `1`. Then the first block is already the short last block. It must still be reversed.
- Does `n` have to be a multiple of `k`? **No**. When it is not, the last block has `n % k` boxes.

> **Note:** These questions look small, but each one is a test case. "What if `k > n`?" gives the second sample. "What if `n` is not a multiple of `k`?" gives the first. If you ask them before coding, you write the test list and the code at the same time.

### Questions about the output

- One line, `n` numbers, single spaces, no space at the end. The harness prints it.
- Nothing is added or removed. The answer is a rearrangement of the same `n` values.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 8, k = 3:  11 12 13 14 15 16 17 18   ->  13 12 11 16 15 14 18 17
```

**Why this example?** It has two full blocks and one short block of `2`. It is the first sample, it is big enough to show the pattern and small enough to keep in our head. We will use it for our hand run.

```text
n = 5, k = 7:  4 9 2 6 1   ->  1 6 2 9 4
```

**Why this example?** Here `k` is bigger than `n`. There is only one block, and it is short. A loop that only handles "full" blocks does nothing here and prints the line unchanged.

```text
n = 6, k = 2:  1 2 3 4 5 6   ->  2 1 4 3 6 5
```

**Why this example?** `n` is a multiple of `k`, so there is no short block. A solution that forgets the short block still passes this one. That is why we never test with only "nice" numbers.

```text
n = 7, k = 3:  1 2 3 4 5 6 7   ->  3 2 1 6 5 4 7
```

**Why this example?** The last block has exactly one box. Reversing one box changes nothing, so a solution that skips the short block passes this one too, by luck. But a solution that does not clamp the end of the block reads past the line here.

Some observations:

- The blocks start at `0`, `k`, `2k`, `3k`, ... and we keep going **while the start is less than `n`**.
- A full block that starts at `start` ends at `start + k - 1`.
- The last block ends at `n - 1`, the last box of the line, even if `start + k - 1` is bigger.
- So the end of every block is the **smaller** of `start + k - 1` and `n - 1`. In code: `end = min(start + k, n) - 1`.
- Blocks never overlap. Reversing one block does not touch any other block, so the order in which we handle them does not matter. We go from left to right because it is natural.

### Brute force

The most direct idea: cut the line into pieces, reverse each piece into a new list, and glue the pieces together.

```python
out = []
for start in range(0, n, k):
    out += a[start:start + k][::-1]
```

Python slicing helps here: `a[start:start + k]` stops at the end of the list by itself, so the short block is handled for free. This is correct, and it is `O(n)`. But it builds a second array of size `n`, and the problem asks us to change the line **in place**. In C++ or Java there is no free slicing either: we would have to write the copy loops and the `min` ourselves, and then we have done the real work anyway. So let's do the real work directly.

### Optimal

**Step 1: a tool that reverses one range.** The lesson reversed a whole array with two pointers: `left = 0`, `right = n - 1`, swap, walk inwards while `left < right`. To reverse only a part, we start the pointers at the ends of that part instead.

```python
def reverse_range(a, left, right):
    while left < right:
        a[left], a[right] = a[right], a[left]
        left += 1
        right -= 1
```

This is the lesson's loop with two new parameters. When `left == right` (a range of one box) or `left > right` (an empty range), the loop does nothing, which is exactly right.

**Step 2: the loop over blocks.** The starts go `0, k, 2k, ...`, and each end is clamped to the last box.

```python
def reverse_blocks(a, k):
    n = len(a)
    for start in range(0, n, k):
        end = min(start + k, n) - 1
        reverse_range(a, start, end)
```

Let's run it by hand on the first sample, `n = 8`, `k = 3`, `a = 11 12 13 14 15 16 17 18`, starting from index `0`:

- `start = 0`: `end = min(3, 8) - 1 = 2`. Reverse boxes `0` to `2`. `left = 0`, `right = 2`: swap, so `a[0] = 13` and `a[2] = 11`. Now `left = 1`, `right = 1`, and `1 < 1` is false. The middle box `12` stays. The line is `13 12 11 14 15 16 17 18`.
- `start = 3`: `end = min(6, 8) - 1 = 5`. Swap boxes `3` and `5`: `a[3] = 16`, `a[5] = 14`. Box `4` stays. The line is `13 12 11 16 15 14 17 18`.
- `start = 6`: `end = min(9, 8) - 1 = 7`. Here the clamp works: `start + k - 1` would be `8`, which is not a box. Swap boxes `6` and `7`: `a[6] = 18`, `a[7] = 17`. The line is `13 12 11 16 15 14 18 17`.
- `start = 9`: `9 < 8` is false, so the loop stops.

The answer is `13 12 11 16 15 14 18 17`, the same as the expected output.

Now the second sample, `n = 5`, `k = 7`, `a = 4 9 2 6 1`:

- `start = 0`: `end = min(7, 5) - 1 = 4`. Reverse boxes `0` to `4`: swap `0` and `4`, then `1` and `3`; box `2` stays. The line is `1 6 2 9 4`.
- `start = 7`: `7 < 5` is false, so the loop stops.

The answer is `1 6 2 9 4`. One `min` handled both the short block and the case `k > n`.

> **Note:** When a formula has a special case at the edge, try to find one expression that covers both. Here `min(start + k, n) - 1` gives `start + k - 1` for a full block and `n - 1` for the short one. One line instead of an `if`, and no case to forget.

**Wrong turns worth seeing.** There are three mistakes that people make again and again here, and each one passes some tests.

1. **Skipping the short block.** A common first loop is "for every full block": `for (start = 0; start + k <= n; start += k)`. It reverses `11 12 13` and `14 15 16` and stops, so `17 18` stays as it was: the output is `13 12 11 16 15 14 17 18`. On the second sample it does nothing at all. It passes every test where `n` is a multiple of `k`, and every test where the short block has only one box.
2. **Reversing the whole array.** Some people read "reverse" and reverse the whole line once. On the first sample that gives `18 17 16 15 14 13 12 11`. It passes only when `k ≥ n`, like the second sample, which makes it look right for a moment.
3. **Not clamping the end.** With `end = start + k - 1`, the last block of the first sample gets `end = 8`. Box `8` does not exist. Java throws `ArrayIndexOutOfBoundsException` on the first swap; C++ reads and writes memory that is not part of the vector, which is undefined behaviour and may print garbage or crash.

**Lesson: when you cut an array into pieces of size `k`, check the last piece by hand. Its end is `min(start + k, n) - 1`, and it is reversed like every other piece.**

Let's recap what we found:

1. A small tool `reverseRange` reverses any part of the array with two pointers.
2. The blocks start at `0, k, 2k, ...` while `start < n`.
3. Each block ends at `min(start + k, n) - 1`, which handles the short block and `k > n`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `reverseRange` loop while `left < right`, not `left <= right`? Yes. `<=` would swap the middle box with itself, which is harmless, but `<` is the clean stop.
- Do `left` and `right` move in **every** step? Yes, `left++` and `right--` after each swap.
- Does the block loop run while `start < n`, not `start + k <= n`? Yes, so the short block is included.
- Is `end` clamped with `min(start + k, n) - 1`? Yes.
- Does `start` grow by `k`, not by `1`? Yes. Growing by `1` would reverse overlapping ranges and scramble the line.
- Do both functions take `a` by reference? Yes: `vector<int>&` in C++; in Java an `int[]` already points to the caller's array.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: where each block starts and ends, and which two boxes swap.

[[visual:reverse-blocks-dry-run]]

### What is the time complexity?

Each box belongs to exactly one block. Inside a block of size `s`, `reverseRange` does `s / 2` swaps, so every box is touched at most once. Adding up over all blocks gives at most `n / 2` swaps in total, plus one `min` per block. So the time complexity is `O(n)`, whatever `k` is. Reading and printing are also `O(n)`.

### What is the space complexity?

`O(1)` extra: the indexes `start`, `end`, `left` and `right`. We change the caller's array and never build a second one.

### Interesting observations

- The helper is the lesson's reverse with two parameters added. Making a tool a little more general (a range instead of the whole array) often turns one solved problem into many.
- When `k = 1`, every block is one box and nothing moves. When `k ≥ n`, there is one block and the problem becomes "reverse the whole line". Our one loop covers both ends without an `if`.
- The blocks are independent. You could reverse them in any order, or even on different computers, and get the same line.
- Doing the operation twice gives back the original line: reversing a block twice changes nothing. That is a quick self-test: run your function twice on a random line and compare.

### Common mistakes

- Looping only over full blocks (`start + k <= n`), which leaves the short block alone.
- Reversing the whole array, which is right only when `k ≥ n`.
- `end = start + k - 1` without the clamp, which reads past the last box.
- Moving `start` by `1` instead of by `k`.
- Writing the swap as `a[left] = a[right]; a[right] = a[left];`, which loses the old `a[left]`. Use a temporary variable or `swap`.

### Edge cases our tests check

One student with `k = 1` and with the biggest `k`, `k = 1` on longer lines, `k = n`, `k = n - 1`, `k` bigger than `n`, `n` a multiple of `k`, a last block of one box and of two boxes, all roll numbers equal, the biggest roll number `1000000`, and lines of `100000` students with small, medium and huge `k`.

### Interview follow-ups

- "Reverse only the first `k` boxes and leave the rest." One call: `reverseRange(a, 0, min(k, n) - 1)`. This is the problem `reverse-first-k` in our bank.
- "Swap every pair of neighbours." That is this problem with `k = 2`, and it is the problem `swap-neighbour-pairs`.
- "Leave the short last block as it is." Then the loop condition really is `start + k <= n`, the mistake from above becomes the right answer. Always check which version you are asked.
- "Rotate the array left by `k`." The lesson's three-reversal trick uses this same `reverseRange`: reverse `a[0..k-1]`, reverse `a[k..n-1]`, then reverse the whole array.

Related problems in our bank, from easy to harder: `reverse-the-shelf` (one reverse in place), `reverse-first-k` (one range), `swap-neighbour-pairs` (blocks of 2), and this one (blocks of any size).

**Reflection links a new idea to an old one: reversing every block is the lesson's two-pointer reverse, called once per block, with one `min` to keep the last block inside the line.**
