## Problem

**A row of `n` diyas is given as a string of `0` (dark) and `1` (lit). One press flips exactly `k` neighbouring diyas, a block that fits inside the row. Print the fewest presses that light every diya, or `-1` if it cannot be done.**

```text
Input          Output
8 3            3
00010110
```

Press the block starting at diya 0 (the row becomes `11110110`), then at diya 4 (`11111000`), then at diya 5 (`11111111`). Three presses, and no fewer can do it.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. "Fewest moves" suggests greedy or search, but with `n` up to `200000` a search is out. The trick is to find a diya that has **only one way** to be fixed. When a choice is forced, greedy is not a guess; it is the only option. The second tool is a **queue** that remembers which presses are still "active", so we never flip `k` diyas by hand.

Let's break the statement into its **key parts**:

- A press flips a block of exactly `k` neighbours, `j .. j + k - 1`, and the block must fit: `0 ≤ j ≤ n - k`.
- Flipping means lit becomes dark and dark becomes lit.
- We want **every** diya lit, with the **fewest** presses.
- It may be **impossible**: then `-1`.
- Up to `200000` diyas, and `k` can be as large as `n`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long fewestFlips(const string& s, int k);  // fewest presses, or -1
```

### Questions about the input

- Can `k` be 1? **Yes.** Then every dark diya is pressed alone, and the answer is the number of `0`s.
- Can `k` be `n`? **Yes.** Then there is only one block, the whole row: the answer is 0 (all lit), 1 (all dark), or `-1`.
- Can every diya already be lit? **Yes.** The answer is 0.

### Questions about the output

- One number? **Yes**: the count, or `-1`.
- How big can the count be? At most `n - k + 1`, the number of different blocks. We will see why.

### Questions about the speed

- Can we try every set of blocks? There are `2^(n - k + 1)` sets. **No.**
- If we know which blocks to press, can we flip them one by one? Each press flips `k` diyas, and there can be about `10^5` presses of `10^5` diyas: `10^10` toggles. **Too slow.**
- So we need to know the state of each diya in O(1), without flipping.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 3, s = 00010110   ->  3
```

**Why this example?** It is the first sample. Diya 4 is dark, and pressing at 4 turns the lit diyas 5 and 6 dark, so a second press is needed right away at 5. The presses overlap, so the state of a diya depends on how many presses cover it.

```text
k = 3, s = 11010   ->  -1
```

**Why this example?** It is the second sample, and it is impossible. After the forced press at diya 2, diya 3 is dark, and the only block that could still fix it would start at 3 and run past the end. A code that does not check the end of the row counts that press and prints 2.

```text
k = 2, s = 10000001   ->  3
```

**Why this example?** Diya 1 is dark: press at 1, making `11100001`. Diya 3 is dark: press at 3, making `11111001`. Diya 5 is dark: press at 5, making `11111111`. The presses jump forward by 2 each time. A code that looks at the original row would press at every original `0` (6 presses, and they would not even light the row).

### Which tool, and why

Two facts turn this into a **greedy with a queue**. First, presses can be done in any order, and pressing the same block twice changes nothing, so a solution is just a **set** of blocks, each used once. Second, diya 0 is covered by only one block, the one starting at 0. So that block is pressed if and only if diya 0 is dark: there is no choice. After that, diya 1 is touched by the block at 0 (already decided) and the block at 1 (not yet), so again there is no choice. The decisions are forced from left to right. To know the state of diya `i` quickly, we keep a **queue** of the starts of the presses that still cover `i`. Each press enters the queue once and leaves once, which is the amortized trick from S5.

### Brute force

Each block is pressed 0 or 1 times, so try every subset:

```text
best = -1
for each set of block starts (a bitmask over 0 .. n - k):
    flip every block in the set
    if every diya is lit: best = min(best, size of the set)
```

This is exact and it is our `brute.py`, but `2^(n - k + 1)` sets is only possible for tiny rows.

The other slow idea is the right greedy with the flips done by hand: when diya `i` is dark, toggle `s[i .. i + k - 1]`. That is correct but costs `k` steps per press. On our dense tests there are about `10^5` presses with `k` around `10^5`, so `10^10` toggles. Even with a very fast inner loop, the C++ version takes over 2 seconds.

### Optimal

**Step 1: a solution is a set of blocks.** Flipping is like adding 1 modulo 2. Two presses on the same block add 2, which is 0: nothing changes. And the order of presses does not matter, because each diya just counts how many presses covered it, modulo 2. So any solution can be written as a set of distinct block starts, and a smallest solution never repeats a block.

**Step 2: the leftmost dark diya forces a press.** Process the diyas from left to right, and suppose every block starting before `i` has been decided. Diya `i` is covered by blocks starting at `i - k + 1 .. i`. All of them are decided except the one starting at `i` (the ones starting after `i` do not cover it). So:

- if diya `i` is lit now (after the decided presses), the block at `i` must **not** be pressed;
- if diya `i` is dark now, the block at `i` **must** be pressed, because it is the last chance to change diya `i`.

If diya `i` is dark and the block at `i` does not fit (`i + k > n`), no solution exists: print `-1`.

So the greedy is not one choice among many; it is the **only** set that can work. If it succeeds, it is the unique solution among sets of distinct blocks, and therefore also the smallest.

**Step 3: the state of diya `i` without flipping.** Diya `i` is lit when its original value, flipped once per covering press, is 1. In other words:

```text
lit(i) = s[i] == '1'  XOR  (number of presses covering i is odd)
```

A press that starts at `p` covers `p .. p + k - 1`. Keep a queue of the starts of the presses made so far that still cover the current diya. When we reach diya `i`, the front press stops covering exactly when `p + k <= i`, so we drop it then. The presses in the queue are exactly the ones covering `i`, and we only need their count.

```text
active = empty queue; presses = 0
for i in 0 .. n - 1:
    if active not empty and front(active) + k <= i: pop front
    lit = (s[i] == '1') XOR (size(active) is odd)
    if not lit:
        if i + k > n: return -1
        push i; presses += 1
return presses
```

At most one press leaves per step, because the starts are different and we check every `i`: the press started at `p` leaves exactly at `i = p + k`.

### Hand run of the first sample

`k = 3`, `s = 00010110`.

```text
i = 0: active = {}       s = 0, covered 0 times -> dark: press at 0, active = {0}
i = 1: active = {0}      s = 0, covered once    -> lit
i = 2: active = {0}      s = 0, covered once    -> lit
i = 3: 0 + 3 <= 3, drop  active = {}  s = 1     -> lit
i = 4: active = {}       s = 0                  -> dark: press at 4, active = {4}
i = 5: active = {4}      s = 1, covered once    -> dark: press at 5, active = {4, 5}
i = 6: active = {4, 5}   s = 1, covered twice   -> lit
i = 7: 4 + 3 <= 7, drop  active = {5}  s = 0, covered once -> lit
presses = 3
```

### Hand run of the second sample

`k = 3`, `s = 11010`. This is the impossible one.

```text
i = 0: active = {}     s = 1 -> lit
i = 1: active = {}     s = 1 -> lit
i = 2: active = {}     s = 0 -> dark: 2 + 3 <= 5, press at 2, active = {2}
i = 3: active = {2}    s = 1, covered once -> dark: 3 + 3 > 5 -> return -1
```

At diya 3 the decision is forced (it must be pressed), but the block does not fit. Since every solution would have to make the same forced choices, no solution exists. Note how early the walk can stop: as soon as one diya is stuck, the rest of the row does not matter.

### The brute force on a tiny row

To trust the "forced" argument, it helps to see every possible set once. Take `k = 2` and `s = 0011`. The blocks start at 0, 1 and 2, so there are `2^3 = 8` sets:

```text
set        row after the presses   all lit?
{}         0011                    no
{0}        1111                    yes   <- 1 press
{1}        0101                    no
{2}        0000                    no
{0, 1}     1001                    no
{0, 2}     1100                    no
{1, 2}     0110                    no
{0, 1, 2}  1010                    no
```

Exactly one set works, `{0}`, and the greedy finds it with one press. This is the uniqueness from Step 2 in action: among sets of distinct blocks, there is never more than one solution.

### Wrong turns

**Wrong turn 1: look at the original row.** "Press wherever `s[i] = 0`" ignores the effect of earlier presses. In the first sample that presses at 0, 1, 2, 4 and 7, and press 7 does not even fit. The state of a diya is the original value **and** the parity of the presses covering it.

**Wrong turn 2: forget the end of the row.** When `i + k > n`, a press at `i` would hang off the end. The statement does not allow it. A code without this check prints a count for impossible rows, like 2 for the second sample.

**Wrong turn 3: a block one too long.** Dropping a press when `p + k < i` keeps it one diya longer than its block. Then the parity is wrong at diya `p + k`, and the answer is wrong for many rows. Write the cover rule once, `p <= i <= p + k - 1`, and derive the drop test from it: drop when `i >= p + k`.

**Wrong turn 4: flip by hand.** It is right, but `O(n · k)`. The queue (or a difference array, see below) makes it `O(n)`.

**Wrong turn 5: search for a clever choice.** Some learners think "maybe pressing a different block first would save a press". Step 2 shows there is no choice at all. Spending time on a search or a DP here is spending time on nothing.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the old press dropped when `front + k <= i`? Yes, the block `p .. p + k - 1` ends before `i`.
- Is the drop done **before** the state of diya `i` is read? Yes.
- Is the end check `i + k > n` done before pressing? Yes.
- Does an all-lit row return 0? Yes, no press happens.
- Is the count small enough for an `int`? Yes, at most `n`, but the references use 64-bit anyway.

A few notes on the languages:

- **C++**: `deque<int>` for the active presses; `active.size() % 2` for the parity.
- **Java**: an `int[]` queue with `head` and `tail`. The parity is `(tail - head) % 2`.
- **Python**: `collections.deque`.
- **C**: an `int` array queue.
- **JavaScript**: an `Int32Array` queue with two indexes.

[[code-tabs]]

The code is one loop with a queue. Only the parity of the queue size matters, but keeping the starts tells us exactly when each press ends.

## Testing / Reflection

Let's watch the code on the first sample: presses starting at dark diyas, and old presses leaving the queue when their block ends.

[[visual:diya-flips-dry-run]]

### What is the time complexity?

The loop runs `n` times. Each press is pushed once and popped at most once. So the **time complexity** is O(n): `200000` steps, against about `10^10` toggles for flipping by hand.

### What is the space complexity?

O(n) for the queue in the worst case. In fact the queue never holds more than `k` starts, because a start leaves `k` steps after it enters. With the array queue in Java, C and JavaScript we still allocate `n` slots, because the head and the tail only move forward; a ring buffer of size `k` would also work.

### A difference array does the same job

Instead of a queue, you can keep an array `ends` of size `n + 1` and a running parity `cur`. When you press at `i`, flip `cur` and mark `ends[i + k] ^= 1`. At each `i`, first apply `cur ^= ends[i]`. This is the "difference array" view of the same idea: a press changes the state from `i` to `i + k - 1`, so it has a start event and an end event. Both views cost O(n). The queue is closer to "the presses that are still active", which is the way S5 taught it.

### Why the greedy is optimal, said once more

There is no greedy "risk" here. The proof is not "this choice is good", it is "this choice is forced". Diya `i` can only be changed by blocks starting at `i - k + 1 .. i`. Once the blocks before `i` are fixed, the block at `i` is the last one that can change diya `i`, so its use is decided by diya `i` alone. Every solution must make exactly the same decisions, so there is at most one solution among sets of distinct blocks. If the greedy finds it, its size is the answer; if the greedy gets stuck, there is none.

That also explains why the count is at most `n - k + 1`: each block is used at most once.

### Reading the code once more

The order of the three lines inside the loop matters. First drop the press that has ended, then read the state, then maybe press. If you pressed first and then dropped, the press at `i` could never be counted for diya `i` itself. If you read the state before dropping, a press that ended at `i - 1` would still flip diya `i`.

`(s[i] == '1') != (count % 2 == 1)` is an XOR of two booleans. It reads: "lit now if it was lit and covered an even number of times, or dark and covered an odd number of times".

### Why the slow idea is really slow

On the dense anti test, about 95 percent of the blocks are in the answer, and `k` is `100000` with `n = 200000`. That is about `95000` presses, each toggling `100000` diyas: `9.5 · 10^9` toggles. Even a loop that the compiler turns into wide vector instructions needs about 2 seconds. The queue version does `200000` small steps.

### A rule that looks smart and is wrong

A common idea is "find each run of dark diyas and press it in pieces of `k`". On `000` with `k = 3` that is right: one press. But a press also flips the **lit** diyas inside its block, and runs are not independent once blocks overlap them. Take `0100` with `k = 2`. The runs are `0` and `00`. "Press each run" would press `0..1` for the first run (turning diya 1 dark) and `2..3` for the second: the row becomes `1011`, not lit. The forced walk gives: press at 0 (`1000`), press at 1 (`1110`), and now diya 3 is dark with no block left that fits: `-1`. In fact, no set of presses lights this row. The run idea is right only when presses may have **any** length up to `k`, which is a different problem (see the follow-ups).

### Hand run of the third example

`k = 2`, `s = 10000001`. This one shows presses that never overlap the end.

```text
i = 0: s = 1                         -> lit
i = 1: s = 0                         -> dark: press at 1, active = {1}
i = 2: s = 0, covered once           -> lit
i = 3: drop 1 (1 + 2 <= 3); s = 0    -> dark: press at 3, active = {3}
i = 4: s = 0, covered once           -> lit
i = 5: drop 3; s = 0                 -> dark: press at 5, active = {5}
i = 6: s = 0, covered once           -> lit
i = 7: drop 5; s = 1                 -> lit
presses = 3
```

Every press lights two dark diyas at once, so six dark diyas need three presses. The queue never holds more than one start here, because the presses do not overlap. On the first sample, presses at 4 and 5 overlap, and the queue holds two starts at diya 6, which is why diya 6 (originally lit) ends lit again.

### Interesting observations

- The answer, if it exists, is **unique** as a set of blocks. So "fewest" is the same as "the only one". That is unusual for a "fewest moves" problem and a good thing to notice in an interview.
- With `k = 1` the answer is the number of `0`s, and it always exists. With `k = 2` and more, many rows have no answer at all.
- With `k = n` there is only one block: 0, 1 or `-1`.
- Counting the `0`s does not tell you the answer. The row `0110` with `k = 2` has two dark diyas, but it needs three presses: at 0 (giving `1010`), at 1 (giving `1100`) and at 2 (giving `1111`). Only the left-to-right walk knows.
- If the target were "all dark" instead of "all lit", flip every character of `s` first and solve the same problem.

### The same idea in two dimensions

A well-known puzzle extends this to a grid: a press flips a cell and its neighbours, and you want all cells lit. There the first row is **not** forced, because a cell in the first row can be fixed from the row below it too. The standard trick is to try every choice for the first row (`2^m` choices for `m` columns), and then every later row is forced, exactly as in our walk: a dark cell in row `r` can only be fixed by pressing the cell below it. So the one-dimensional forced walk is the inner loop of the two-dimensional puzzle. It is a good example of how a small, clean S5 idea becomes a part of a harder problem.

### Quick checks on any answer

- The answer is `-1` or between 0 and `n - k + 1`.
- Apply the printed presses to the row by hand (on small tests) and check every diya is lit.
- For `k = 1` the answer equals the count of `0`s.
- An all-lit row gives 0; an all-dark row with `n` divisible by `k` gives `n / k`, and an all-dark row with `n` not divisible by `k` gives `-1`.

### How our anti tests are built

- **Dense solvable rows**: start from an all-lit row and press 95 percent of the blocks. The greedy must find all of them, and flipping by hand costs `10^10` toggles.
- **Rows with one extra dark diya near the end**: impossible, against a missing end check.
- **Random rows**: almost always impossible, and they catch codes that use the original row.
- **Sparse solvable rows** with small `k`: presses are rare, against window off-by-ones.

### How to test your own code

The subset brute force is short and exact. Compare on all rows of length up to 12 and every `k`. Then build solvable rows by pressing random blocks on an all-lit row: you know a solution exists, so `-1` would be a bug. Finally run one dense row with large `k` for speed.

### Common mistakes

Most of these are about the window edges.

- Using the original row instead of the current state.
- No check that the block fits at the right end.
- Dropping a press one step too late or too early.
- Reading the state before dropping the ended press.
- Flipping `k` diyas per press: right, but too slow.
- Looking for a clever search when every choice is forced.
- Pressing each run of dark diyas in pieces, as if lit diyas inside a block stayed lit.
- Printing 0 instead of `-1` when the walk gets stuck, because the counter was printed without checking.

### Edge cases our tests check

One lit diya, one dark diya, a block that is the whole row (all dark, and mixed), two separate dark pairs, all dark with `k` dividing `n`, `k = 1`, rows that look fixable but are not, a dark middle between lit ends, a long block that cannot fit, an all-lit row, a dark diya near the end, and dense rows with large `k`.

### Where this shows up for real

Any machine that changes a fixed-size group of neighbours at once has this shape: a printer head that toggles a band of pixels, a road roller that covers exactly `k` metres, a light controller for a stage with grouped switches. Whenever the leftmost unfixed spot can only be fixed by one action, the plan builds itself from left to right, and a queue of active actions keeps it fast.

On the society gate itself, Sunil bhau can use the walk with a chalk and no maths at all. He stands at the left end and walks right. Whenever the diya in front of him is dark, he presses the remote with its block starting there, and he writes a small tick on the ground where that block will end. Every time he passes a tick, one press stops affecting the diyas ahead. Counting the ticks still ahead of him, odd or even, tells him whether the next diya has been flipped. That chalk-and-ticks routine is exactly our queue.

### Interview follow-ups

- "Print the presses." Print the starts as you push them.
- "The remote can flip any block of length **at most** `k`." Now the choice is free: just press each maximal run of dark diyas in pieces of up to `k`, and the answer is the sum of `ceil(run / k)`.
- "Two rows, and a press flips the same block in both." The forced argument still works column by column if the two rows must agree; otherwise it may be impossible at once.
- "Each press costs a different amount depending on where it starts." Still no choice: the forced set is the only solution, so the cost is just its sum.
- "Answer many rows with the same `k`." Each row is independent, and each costs O(n), so the total is the sum of the lengths.
- "Make the row match a target pattern instead of all lit." XOR the row with the target and solve for all zeros or all ones the same way.

**Reflection: when the leftmost unsolved spot has exactly one way to be fixed, greedy is forced and therefore optimal. A queue of the actions that are still active turns "flip `k` things" into "count the active ones", and the whole walk is O(n).**
