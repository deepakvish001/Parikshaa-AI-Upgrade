## Problem

**Jumps come one by one. Each new jump wipes every newest entry on the board that is not longer than it, and is then written on the board. Print the total number of wiped entries, the most wiped by one jump, and the entries left at the end.**

```text
Input                          Output
6                              5 3 1
420 380 400 400 350 450
```

The first 400 wipes 380, the second 400 wipes the equal 400, and 450 wipes 350, 400 and 420. That is `1 + 1 + 3 = 5` wiped, at most 3 by one jump, and only 450 is left.

## Understand The Problem

Let's not jump to code. The rule is a loop inside a loop, and the first question everybody asks about such code is "isn't it `O(n^2)`?". We will answer that question with a count, not a guess.

> **Note:** In an interview, when you see a `while` inside a `for`, do not multiply the two loop sizes by reflex. Ask what the inner loop **uses up**. If it removes things that never come back, the inner loop is limited by the total number of things, not by `n` per step.

Let's break the statement into its **key parts**:

- The board is read from the **newest** entry. Only the newest entry can be wiped or looked at. That is a **stack**.
- A new jump `h` wipes entries **while** the newest one is **not longer**: shorter **or equal**.
- The wiping stops at the first entry that is **strictly longer** than `h`, or when the board is empty.
- Then `h` is written as the newest entry, always.
- We print three numbers: the **sum** of the wipes, the **maximum** of the wipes of one jump, and the **final size** of the board.

Before any logic, let's write the shape of the function we will fill in:

```python
def add_jump(h):
    # wipe the newest entries that are <= h,
    # write h,
    # return how many were wiped
    ...
```

The main program then calls it for every jump and keeps the total and the maximum.

### Questions about the input

- Can two jumps be equal? **Yes**, and an equal entry **is** wiped. The heights are only up to 900, so equal jumps are common.
- Can there be only one jump? **Yes.** Nothing is wiped, and the board has 1 entry.
- How many jumps? **Up to `10^5`.**

### Questions about the output

- Can the total be 0? **Yes**, when the jumps only fall. Then the answer is `0 0 n`.
- How big can the total be? At most `n - 1`, because the last entry written is never wiped. A normal integer is enough.
- Is the final size related to the total? We will see that it is, and that is a nice check.

### Questions about the board

- Does the board stay in any order? **Yes.** From the oldest entry to the newest, it is strictly falling. A new jump wipes everything not longer than itself, so after it is written, everything above it is strictly longer.
- Can a wiped entry come back? **No.** It is gone for ever. This one fact will give us the speed.

### Questions about the method

- Do we need to know **which** entries a jump wipes? **No**, only how many. But we must keep the live entries, because later jumps compare with them.
- Can we sort the jumps? **No.** The order of the jumps is the whole story: a jump can only wipe entries written before it.
- Is one slow jump a problem? **No**, if the total work over all jumps is small. We will count that total.

Let's restate the task in our own words: **simulate a stack where each new value pops every top value that is not larger, and report the pops: their sum, their largest single batch, and what is left.** The simulation is honest; our job is to make sure it does not do extra work.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write the board from the oldest entry to the newest, so the **last** number is the one a new jump looks at.

```text
jumps: 500 400 300 200 100
board: 500 -> 500 400 -> 500 400 300 -> ... -> 500 400 300 200 100
wiped: 0 0 0 0 0           answer: 0 0 5
```

**Why this example?** It is the "empty" case: every jump is shorter than the newest entry, so nothing is ever wiped and the board keeps everything.

```text
jumps: 100 100 100 100 100
board: 100 -> 100 -> 100 -> 100 -> 100     (each 100 wipes the one before)
wiped: 0 1 1 1 1           answer: 4 1 1
```

**Why this example?** It is the tie rule. If we wiped only **strictly** shorter entries, the board would grow to five 100s and the answer would be `0 0 5`.

```text
jumps: 510 505 500 495 490 485 480 600
board after 480: 510 505 500 495 490 485 480
600 wipes all seven
answer: 7 7 1
```

**Why this example?** It is the second sample, and it shows one **expensive** jump: 600 wipes 7 entries at once. A solution with `if` instead of `while` would wipe only 480.

Some observations:

- Each jump is **written once**.
- Each entry is **wiped at most once**: after it is wiped, it is gone.
- So the total wiped is at most the number of jumps. In fact, every jump is either still on the board at the end or was wiped once, so **total wiped = n - final size**.

### Brute force

A first idea that many people write: never really delete anything. Keep the whole history of jumps with a flag "still on the board". For a new jump, walk back from the newest entry, skip wiped entries, wipe live entries that are not longer, and stop at the first live entry that is longer.

```python
j = len(hist) - 1
while j >= 0:
    if alive[j]:
        if hist[j] <= h:
            alive[j] = False; removed += 1
        else:
            break
    j -= 1
```

It is correct, and it is a fine checker for small tests. But look at what the walk passes: **wiped** entries too. They are never removed from the history, so they pile up, and later walks pass them again. Take `900` followed by `5 6 5 6 ...`. Every `6` wipes the `5` before it and the previous `6`; to find out that nothing else is to be wiped, it must walk back over all the dead 5s and 6s until it meets 900. With `10^5` jumps that is about `n^2 / 4 = 2.5 · 10^9` steps. Too slow.

### Optimal

The fix is simple: keep **only the live entries**, in a real stack, and really remove the wiped ones.

```python
board = []

def add_jump(h):
    removed = 0
    while board and board[-1] <= h:
        board.pop()
        removed += 1
    board.append(h)
    return removed
```

The main loop adds `removed` to `total` and keeps `most = max(most, removed)`. At the end we print `total`, `most` and `len(board)`.

Let's run it by hand on the first sample, from the first jump:

```text
h     wipes (from the top)     removed   board after             total  most
420   -                        0         420                     0      0
380   -                        0         420 380                 0      0
400   380                      1         420 400                 1      1
400   400 (equal)              1         420 400                 2      1
350   -                        0         420 400 350             2      1
450   350, 400, 420            3         450                     5      3
```

The answer is `5 3 1`, as expected. And `n - final size = 6 - 1 = 5`, the total.

Now the question from the start: one jump can pop many entries, so is this `O(n^2)`? Count the pops over the **whole run**. Every jump is pushed exactly once. A popped entry is gone and never pushed again. So the number of pops in the whole run is at most the number of pushes, `n`. All the `while` loops together run at most `n` times, and the whole program is `O(n)`. The expensive jumps pay for entries that the cheap jumps wrote, and each entry can be paid for only once. This is exactly the argument of the lesson for the monotonic stack: **count pops, not loop levels**.

Let's also run the second sample and put the `if` version next to it, because this is where the two differ most:

```text
h     while: removed  board after         if: removed  board after
510   0               510                 0            510
505   0               510 505             0            510 505
...   (each jump shorter, nothing wiped)
480   0               510 ... 480 (7)     0            510 ... 480 (7)
600   7               600                 1            510 505 500 495 490 485 600
```

With `while` the answer is `7 7 1`. With `if` it is `1 1 7`: the board now has 600 under 485, which breaks the falling order for every later jump.

Here the brute force and the stack do the same wipes. The only difference is that the brute force keeps the wiped entries around and walks over them again. Removing them for real is what lets every entry be "used up" once.

A wrong turn worth seeing: "a new jump only needs to beat the newest entry, so one check is enough".

```python
if board and board[-1] <= h:
    board.pop()
    removed += 1
board.append(h)
```

On the first sample, 450 wipes only 350 and is written under 420 and 400. The board stops being falling, the next jumps compare with the wrong entries, and the answer is `3 1 3` instead of `5 3 1`. **Lesson: when a rule says "while", the code says `while`. A step that can remove many items must loop, and the amortized argument tells you that the loop is not a problem.**

> **Note:** The ties trap is quieter. With `<` instead of `<=`, the first sample gives `5 4 1`: the second 400 does not wipe the first one, so the board keeps two 400s, and 450 later wipes 4 entries instead of 3. The total happens to be right, but the maximum is wrong. Always ask what happens on **equal** values; the statement says it in its own words ("not longer"), and your comparison must match those words exactly.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the comparison `<=`, so an equal entry is wiped? Yes.
- Is the wipe a `while` loop that also checks for an empty board first? Yes, the empty check comes before reading the top.
- Is `h` written after the loop, every time? Yes.
- Do we keep both the sum and the maximum of `removed`? Yes.
- In Java and C the board is an array of size `n` with a top index: at most `n` entries are ever on it.

[[code-tabs]]

Notice how short this part is. The real work was in counting the pops over the whole run. The code itself is the same code a beginner would write; the analysis is what tells us it is good enough.

## Testing / Reflection

Let's watch the code on the first sample: every frame is either one wipe or one write. Count them: 5 wipes and 6 writes, 11 steps for 6 jumps.

[[visual:record-board-dry-run]]

### What is the time complexity?

Each jump is pushed once and popped at most once, so all the `while` loops together make at most `n` pops, plus `n` pushes. The time complexity is `O(n)`, even though one jump can cost `O(n)` by itself. The brute force with flags is `O(n^2)` in the worst case.

### What is the space complexity?

`O(n)` for the board in the worst case (jumps that only fall).

### A check with the bank of coins

The bank method of the lesson gives the same bound one jump at a time. Let every jump pay 2 coins: 1 for its own write, and 1 left on the entry it writes. When a later jump wipes that entry, it uses the coin that the entry carries. So a jump pays only for its own write; all its wipes are prepaid. The bank never goes below 0, because each entry carries exactly the one coin its wipe needs, and an entry is wiped at most once. So `n` jumps cost at most `2n` coins.

### Interesting observations

- **Total wiped = n - final size.** You can compute the first number without counting a single pop. It is a good self-check for your code.
- One jump can wipe the whole board (the second sample shape), while the total is still at most `n - 1`. One expensive step does not make the run expensive.
- The final board is the list of "records that still stand": every entry on it is strictly longer than every later jump.
- Because the board is strictly falling and every height is between 1 and 900, the board can never hold more than 900 entries. So in this problem one jump wipes at most 900 entries; the amortized bound is still the better one for the total.
- The order of the board is strictly falling at all times, so the newest entry is always the shortest one. That is why checking only the top is enough to decide whether to keep wiping.

### Why the flag walk is slow, counted

Let's count the brute force on the saw `900 5 6 5 6 ...` with `n` jumps. After `2j` of the small jumps, the history holds about `2j` dead entries between 900 and the newest live one. Every `6` must walk past all of them to reach 900, so the `j`-th `6` costs about `2j` steps. Adding over all `n / 2` sixes gives about `2 · (1 + 2 + ... + n/2)`, which is about `n^2 / 4`. For `n = 10^5` that is `2.5 · 10^9` steps. The stack version, on the same input, makes exactly one push per jump and at most two pops per `6`: about `2n` steps. Same wipes, same answer, a factor of more than ten thousand in time. Rising jumps are even worse for the walk: each jump wipes the one before it and then passes every earlier dead entry, about `n^2 / 2` steps in all.

### Where this pattern comes back

The record board is the **monotonic stack** of this module, seen from the cost side. Next greater element, previous smaller element, the largest rectangle under a skyline, the span of a price: they all push every index once and pop it at most once, and they are all `O(n)` for the same reason. The monotonic deque of sliding windows adds pops from the front, but the count is the same: every index enters once and leaves once. Whenever you write a `while` that pops inside a `for` that pushes, you can say "pushed once, popped at most once, so `O(n)`" without any more work.

### Common mistakes

- `<` instead of `<=`: equal entries stay, the board is no longer strictly falling, and all three numbers can change.
- `if` instead of `while`: one wipe per jump at most.
- Reading the top of an empty stack: check `board` is not empty first.
- Keeping wiped entries with flags: correct, but `O(n^2)` on tests where dead entries pile up.
- Printing `n - total` for the final size and getting it right by luck, but computing `total` wrongly: test the two separately.

### How to test your own code

Write the brute force with flags, generate random jumps with only 2 or 3 different heights (so ties are frequent), and compare all three numbers on a few thousand small lists. Then run the big tests: `10^5` rising jumps, `10^5` falling jumps, and the saw `900 5 6 5 6 ...`; each must finish in a fraction of a second.

### Edge cases our tests check

One jump, all jumps equal, only falling jumps (nothing wiped), only rising jumps (one wipe each), one huge jump at the end that wipes everything, ties in the middle of a wipe, the smallest and largest heights, `10^5` jumps with only two different heights, and the saw that makes a flag-based walk quadratic.

### Interview follow-ups

- "For each jump, print the newest entry it could not wipe." It is the top of the stack after the loop, before the write: the previous strictly longer jump. That is the classic "previous greater element".
- "What if equal entries must stay?" Change `<=` to `<`; the board becomes non-increasing instead of strictly falling, and the same `O(n)` argument still works.
- "Prove the `O(n)` bound to me in one sentence." Every entry is pushed once and popped at most once, so the pops in the whole run are at most `n`.
- "Jumps can also be cancelled: undo the last jump." Then wiped entries must come back, so you must remember what each jump wiped. The total stays `O(n)` only if each jump is undone at most once; an undo-redo loop can repeat an expensive jump again and again, and the amortized argument breaks.

**Reflection: the code is a loop inside a loop, but the inner loop eats entries that never come back. Counting what is used up over the whole run, instead of multiplying loop sizes, is the whole of amortized analysis in one small problem.**
