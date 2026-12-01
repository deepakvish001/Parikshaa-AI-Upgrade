## Problem

**Slips go on and come off the top of a spike. After any change, Omkar may ask for the total of the top `k` slips (all of them if fewer). Answer every question in `O(1)` time.**

```text
Input      Output
8          50
+ 50       70
+ 20       35
+ 30
? 2
-
? 5
+ 15
? 2
```

The top two slips at the first question are 20 and 30. After the 30 is pulled off, only 50 and 20 are left, so "5 slips" means both of them: 70. Then 15 goes on, and the top two are 20 and 15: 35.

## Understand The Problem

This is a revision problem, so before any code let's name the tools. The story has two signals.

The first signal is **"on top" and "pulled off from the top"**. The newest slip is the one that leaves first. That is last in, first out: a **stack**.

The second signal is **"the total of the top `k` slips"**, asked again and again, with `k` as big as the whole spike. A total of a block of neighbours, asked many times, points to **running totals** (prefix sums). The twist is that our block is always at the **top** of a stack, and the stack keeps changing. We must make the running totals grow and shrink together with the stack.

> **Note:** Two tools that each take one line to say can still be tricky together. Here the question is: when a slip is pulled off, what happens to the running totals? Answer that first, and the code is short.

Let's break the statement into its **key parts**:

- The spike is a **stack**: `+ x` pushes, `-` pops.
- `-` on an **empty** spike does **nothing**. It is not an error.
- `? k` asks for the sum of the **top** `k` slips, the newest ones.
- If `k` is **more** than the number of slips, the answer is the sum of **all** slips. For an empty spike it is `0`.
- Every function must be **`O(1)`**.

Before any logic, let's write the shape of what we will fill in:

```cpp
void pushSlip(long long x);      // put x on top
void pullSlip();                 // remove the top, if any
long long topTotal(long long k); // sum of the top min(k, size) slips
// main: read q commands, call the right function, print each answer
```

We don't know the bodies yet. But we know that all three share one state: the slips on the spike, plus whatever helps us answer fast.

### Questions about the input

- Can the spike be empty when `-` comes? **Yes.** Then nothing happens.
- Can `k` be bigger than the number of slips? **Yes.** Then we add all slips.
- Can `k` be 0? **No.** `k` is at least 1.
- How big is a slip? **Up to `10^9`** rupees.
- How many commands? **Up to 60000.** At least one is a question.

### Questions about the output

- How many lines? **One per `?`**, in order.
- How big can an answer be? Up to 60000 slips of `10^9` each: **`6 · 10^13`**. That does **not** fit in a 32-bit `int`, so we need 64 bits.

> **Note:** A single slip fits in an `int`. It is the **sum** of many slips that does not. Always size a variable for the biggest total, not the biggest item.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
+ 50, + 20, + 30, ? 2, -, ? 5, + 15, ? 2   ->  50, 70, 35
```

**Why this example?** It is the first sample. It has all three commands, a question that asks for more slips than there are (`? 5` with 2 slips), and a push after a pull. The last answer, 35, only comes out right if the pulled 30 is really gone from everything we keep.

```text
-, ? 3, + 1000000000, + 1000000000, + 1000000000, ? 3   ->  0, 3000000000
```

**Why this example?** It is the second sample. A pull on an empty spike does nothing, and a question on an empty spike gives 0. Then three slips of `10^9` make 3000000000, which is more than 2147483647, the biggest `int`.

```text
+ 10, + 20, -, + 5, ? 2, -, ? 2   ->  15, 10
```

**Why this example?** The slip of 20 is pulled off and a new slip of 5 takes its place. If our helper data still remembers the 20, the first answer comes out as 30 or 35 instead of 15. And after the next pull, only the 10 is left.

Some observations:

- A question only ever looks at the **top** of the spike. The bottom slips matter only when `k` reaches them.
- A pull removes exactly the **newest** slip. Nothing below it changes.
- So anything we compute for the **bottom `i` slips** stays true as long as those `i` slips stay on the spike. A pull never touches them.

That last observation is the key. Let's see where it leads.

### Brute force

The direct idea: keep the slips in a list (our stack), and on every question walk down from the top, adding `k` slips.

```python
total = 0
for i in range(len(slips) - 1, max(-1, len(slips) - 1 - k), -1):
    total += slips[i]
```

It is correct, and it is our judge for testing. But one question can cost `O(n)`, where `n` is the height of the spike. With 30000 slips and 30000 questions that each ask for all of them, that is about `9 · 10^8` additions. The statement asks for `O(1)` per command, so we need something better.

### Optimal

Let's keep a second stack next to the slips: the **running totals from the bottom**.

- `pre[0] = 0`.
- `pre[i]` = the total of the bottom `i` slips.

So `pre` always has **one cell more** than `slips`. Now look at the top `k` slips. If the spike has `s` slips, the top `k` are the slips at places `s − k, …, s − 1` (counting from 0 at the bottom). Their total is everything minus the bottom `s − k` slips:

`top k = pre[s] − pre[s − k]`

That is one subtraction: `O(1)`.

Now, how do we keep `pre` right when the spike changes?

- **Push `x`.** The new bottom-`(s + 1)` total is the old total plus `x`. So push `pre[s] + x` onto `pre`. One step.
- **Pull.** The bottom `s − 1` slips are the same slips as before, so `pre[0]` to `pre[s − 1]` are all still right. Only `pre[s]` talks about a slip that is gone. So **pop** the last cell of `pre`. One step.

This is the observation from above at work: a pull only removes the newest total, and every older total stays true. The running totals are just a second stack that moves in step with the first.

- **Question `k`.** If `k > s`, there are not enough slips, so use `take = min(k, s)`. The answer is `pre[s] − pre[s − take]`. When the spike is empty, `s = 0`, `take = 0`, and the answer is `pre[0] − pre[0] = 0`. No special case needed.

```python
def push_slip(x):
    slips.append(x)
    pre.append(pre[-1] + x)

def pull_slip():
    if not slips:
        return
    slips.pop()
    pre.pop()

def top_total(k):
    s = len(slips)
    take = min(k, s)
    return pre[s] - pre[s - take]
```

Now let's hand run the first sample, starting from an empty spike. We write `slips` and `pre` after each command (bottom on the left):

```text
command  slips          pre               answer
+ 50     [50]           [0, 50]
+ 20     [50, 20]       [0, 50, 70]
+ 30     [50, 20, 30]   [0, 50, 70, 100]
? 2                                       s = 3, take = 2: pre[3] - pre[1] = 100 - 50 = 50
-        [50, 20]       [0, 50, 70]
? 5                                       s = 2, take = 2: pre[2] - pre[0] = 70 - 0 = 70
+ 15     [50, 20, 15]   [0, 50, 70, 85]
? 2                                       s = 3, take = 2: pre[3] - pre[1] = 85 - 50 = 35
```

Look at the pull: `pre` simply lost its last cell, 100. The cell 70 was already there and was still right. And when 15 went on, the new last cell is `70 + 15 = 85`, built on the right base.

And the second sample, which starts with an empty spike:

```text
command          slips                                   pre                                                answer
-                []                                      [0]
? 3                                                                                                         s = 0, take = 0: pre[0] - pre[0] = 0
+ 1000000000     [1000000000]                            [0, 1000000000]
+ 1000000000     [1000000000, 1000000000]                [0, 1000000000, 2000000000]
+ 1000000000     [1000000000, 1000000000, 1000000000]    [0, 1000000000, 2000000000, 3000000000]
? 3                                                                                                         s = 3, take = 3: pre[3] - pre[0] = 3000000000
```

The first pull finds nothing and changes nothing. The first question has `take = 0`, so it subtracts a cell from itself and gets 0 without any `if`. The last cell of `pre` is 3000000000, which only a 64-bit number can hold.

Why a stack and not a queue? Do the order check from the lesson: who leaves first? The **newest** slip, because it sits on top of the nail. A queue would pull the oldest slip, the 50 in the first sample, and every later answer would change. And why keep the totals from the **bottom** and not from the top? A total from the top, say "the top 3 slips", changes every time a slip goes on. A total from the bottom, "the bottom 3 slips", does not change until one of those 3 slips leaves, and that only happens when it is the top slip. So totals from the bottom are the ones a stack keeps safe.

In Java and C we don't even need to pop. We keep the arrays and a `size` counter. A pull does `size--`. The cells below `size` are still right, and the next push simply writes over the old cell. That is the same stack, kept in an array.

> **Note:** The **difference** of two running totals gives the total of the block between them. Here the block is always the top of the stack, so we subtract from `pre[s]`, the total of everything.

Now the wrong turns. Each one is a mistake learners really make.

**Wrong turn 1: one running total for everything.** Someone keeps a single variable `sum` of all slips. Push adds, pull subtracts: fine. But a question for the top `k` slips needs the sum of only part of the spike, and one number cannot give that. **Lesson: one total answers "all of them". "The top `k`" needs a total for every height.**

**Wrong turn 2: the bottom `k` instead of the top `k`.** Someone answers `pre[k]`. That is the total of the **oldest** `k` slips. In the first sample it prints 70 for `? 2` (50 + 20), not 50. **Lesson: on a stack, "the top" is the end of the array. Write which end is the top next to your array before you write the formula.**

**Wrong turn 3: no `min(k, s)`.** Someone writes `pre[s] − pre[s − k]` and forgets that `k` can be bigger than `s`. In C++ and Java the index is negative: a crash or an exception. In Python a negative index quietly reads from the **end** of the list, and the program prints a wrong number with no error at all. In the first sample, `? 5` with `s = 2` reads `pre[-3]`, which is `pre[0] = 0` by luck, but on bigger tests the luck runs out. **Lesson: every "if fewer than `k`" in the statement is a `min` in the code.**

**Wrong turn 4: off by one in the subtraction.** Someone writes `pre[s] − pre[s − k + 1]`. That adds only `k − 1` slips. For `? 2` in the first sample it gives `100 − 70 = 30`, just the top slip. **Lesson: `pre[i]` covers `i` slips, so `pre[a] − pre[b]` covers `a − b` slips. Check that `a − b` equals `take`.**

**Wrong turn 5: the totals in `int`.** In Java, `int` running totals pass 2147483647 and wrap around. The difference of two wrapped totals is still right when the **answer** is small, so small tests pass. But when the answer itself is over 2147483647, as in the second sample, it prints a negative number. **Lesson: when you add up to 60000 values of `10^9`, use `long`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `pre` start as `[0]`, one cell more than `slips`? Yes.
- Does a pull on an empty spike do nothing? Yes, we check first.
- Does a pull also pop `pre` (or lower `size`)? Yes.
- Is `take = min(k, s)`? Yes.
- Is the answer `pre[s] − pre[s − take]`? Yes, `take` slips.
- Are the totals 64-bit? Yes: `long long` in C++ and C, `long` in Java. JavaScript numbers are exact below `2^53`, and `6 · 10^13` is far below.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at how `pre` grows with each push, loses one cell with the pull, and how each answer is one subtraction.

[[visual:canteen-spike-dry-run]]

### What is the time complexity?

A push appends one cell to each stack. A pull removes one cell from each. A question does one `min` and one subtraction. Each command is `O(1)`, so the time complexity is `O(q)` for all `q` commands. The brute force is `O(q · n)` in the worst case.

### What is the space complexity?

Two stacks of at most `q + 1` cells: `O(q)`. Strictly, we don't even need `slips`, because the slips never get asked for one by one: `pre` alone is enough. We keep `slips` in the Python reference only to make the dry run easy to follow.

### Interesting observations

- The running totals are a **stack of totals**. A pull only ever removes the newest total, so the older totals never need fixing. This is why prefix sums work here at all: if slips could be pulled from the middle, every total above them would change.
- The answer for the top `k` slips is the total of everything minus the total of the bottom part. "Top" questions on a stack become "bottom" totals, which never change.
- Overflow with wrap-around in Java is sneaky. Both `pre[s]` and `pre[s − take]` wrap by the same amount, so their difference is still right when the true answer fits in an `int`. Only tests with a big answer catch it.
- The same trick works for any operation you can undo by subtraction. For a maximum you cannot subtract, so "the biggest of the top `k` slips" needs a different tool, such as a sparse table over the stack.

### How to test it yourself

Use the brute force as a judge and compare on many small random cases: up to 30 commands, slips up to 100, with lots of pulls and with `k` often bigger than the spike. Add cases with pulls on an empty spike, a pull followed by a push, and a big case where the slips are near `10^9` so the totals pass `2^31`.

### Common mistakes

- Answering with the bottom `k` slips, `pre[k]`.
- Forgetting `min(k, s)`, so `s − k` is negative.
- Subtracting `pre[s − k + 1]`, one slip short.
- Forgetting to pop `pre` on a pull, so later answers still count the pulled slip.
- Popping on an empty spike and breaking the stack.
- Keeping the totals in a 32-bit `int`.

### Edge cases our tests check

A question on an empty spike (answer 0); pulls on an empty spike; `k` equal to the number of slips and `k` much bigger; a pull followed by a push of a different value; `k = 1` many times in a row; answers just above `2^31`; and 60000 commands where a tall spike gets many questions.

### Interview follow-ups

- "Also answer the total of slips number `a` to `b` from the bottom." That is `pre[b] − pre[a − 1]`, the same table.
- "A slip can be pulled from anywhere, not only the top." Then a pull changes every total above it, and you need a tree that updates sums, such as a Fenwick tree.
- "Also print the biggest of the top `k` slips." A maximum cannot be subtracted. One answer: keep, for each height, a jump table of maxima, and rebuild only the new row on each push.
- "Omkar asks for the average of the top `k` slips." Divide the same answer by `take`, and agree with the interviewer what to print for an empty spike, where `take` is 0 and a division would fail.
- "There are two spikes, and a slip can move from the top of one to the top of the other." Keep a `pre` stack for each spike. A move is a pull on one and a push on the other, so both stacks stay right in `O(1)`.
- "Undo the last command, whatever it was." Keep a stack of the commands too: undoing a push is a pull, and undoing a pull pushes the same slip back.

**Reflection: when a stack is asked about its top `k` items again and again, keep a second stack of running totals from the bottom. A pop never changes an older total, so both stacks move together and every question is one subtraction.**
