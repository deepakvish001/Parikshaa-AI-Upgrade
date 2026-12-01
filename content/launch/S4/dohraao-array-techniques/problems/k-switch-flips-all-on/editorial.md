## Problem

**A row of `n` lamps is given as a string of `0` (off) and `1` (on). One press changes exactly `k` neighbouring lamps: every lamp in the block goes from on to off or from off to on. Print the fewest presses that leave every lamp on, or -1 if it cannot be done.**

```
Input:
7 3
0110000

Output:
3
```

Press lamps 1 to 3 and the row becomes `1000000`. Press lamps 2 to 4: `1111000`. Press lamps 5 to 7: `1111111`. That is 3 presses, and no plan with 2 presses works.

## Understand The Problem

This is a checkpoint problem, so the statement does not tell you which tool to use. Before you think about tools, make sure you can say the task in your own words.

- There is a row of lamps, and each one is on or off.
- One press picks a block of exactly `k` lamps that stand side by side, and **flips** all of them. A flip is not "turn on". An on lamp inside the block goes off.
- The block must fit inside the row. With `n = 7` and `k = 3`, the block can start at lamp 1, 2, 3, 4 or 5, and not at lamp 6 or 7.
- We want every lamp on at the end, with as few presses as possible.

Here is Sample 1 drawn as a table. A row of the table is the state of the lamps after a press.

| after | lamp 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| start | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| press 1..3 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| press 2..4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 |
| press 5..7 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

Look at the first press. Lamps 2 and 3 were on, and the press turned them off. That looks like a step backwards, but there was no other choice, as we will see.

> **Note:** Read "changes" carefully. If a press turned lamps on and never off, the answer would just be the number of presses needed to cover all the off lamps. With flips, a press can undo good work, and that is what makes the problem interesting.

The shape of the solution, before we know it:

```
read n, k and the string -> decide the presses in 1 pass from left to right -> print the count or -1
```

### Questions about the input

- How many lamps? **From 1 to 5 · 10^5.**
- How big is `k`? **From 1 to `n`.** With `k = 1` each press flips 1 lamp. With `k = n` there is only 1 block, the whole row.
- How is the row given? **As 1 string of `0` and `1` with no spaces.** Read it as a string, not as `n` separate numbers.
- Can every lamp already be on? **Yes.** Then the answer is 0.

### Questions about the output

- What do we print? **1 integer: the fewest presses, or -1.**
- How big can it get? There are only `n - k + 1` different blocks. We will see that no block is ever pressed twice in a best plan, so the answer is at most `n - k + 1`, at most `5 · 10^5`. An `int` is enough.
- When is it -1? When no set of presses works. Sample 2 shows one such row.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

This is a review problem. The first job is to **recognise** it. Let's collect what the statement tells us and see which tool each clue points to.

**Clue 1: "a press changes exactly `k` lamps that stand next to each other".** That is an update to a **contiguous range**. Many updates on ranges, where only the final state matters, is the job of a **difference array**: mark where an update starts and where it stops, and recover each position with a running total.

**Clue 2: "on becomes off, off becomes on".** A flip is "add 1 and look at the result mod 2". So the running total does not need to be a count. It only needs to be **even or odd**, which is a parity, and parity is what XOR keeps.

**Clue 3: "the fewest presses".** The word "fewest" usually means a search over many plans. Here a few small facts cut the plans down to **exactly 1**, and the method that finds it walks from left to right. A single greedy pass is a common shape in this module.

Let's check these clues on small examples by hand before we trust them.

**Example 1:** Sample 1, `n = 7`, `k = 3`, `0110000` → `3`.

**Why this example?** The first press turns 2 on lamps off, so it shows that the forced move can look bad. It also has a lamp, lamp 2, that is flipped twice in total and ends up on.

**Example 2:** `n = 4`, `k = 3`, `0100` → `-1`.

**Why this example?** It is the smallest kind of impossible row. The left-to-right walk gets stuck at lamp 3, where a block of 3 would need lamps 3, 4 and 5, and there is no lamp 5.

**Example 3:** `n = 5`, `k = 5`, `00000` → `1`.

**Why this example?** With `k = n` there is only 1 block. The answer is 1 if every lamp is off, 0 if every lamp is on, and -1 for any mix.

**Example 4:** `n = 5`, `k = 3`, `01010` → `3`.

**Why this example?** Two presses cover lamp 3 at the same time here. A lamp under 2 active presses is flipped twice, so it is back to how it started. A program that keeps the count 2 and forgets to take it mod 2 goes wrong on this row.

Let's do Example 1 from lamp 1, and think about each choice.

- **Lamp 1 is off.** Which presses can change lamp 1? Only the block that starts at lamp 1, because every other block starts to the right of it. So that block must be pressed an odd number of times. Press it: `1000000`.
- **Lamp 2 is now off.** Which presses can still change lamp 2? Blocks starting at lamp 1 or lamp 2. We have already decided lamp 1's block: changing it again would break lamp 1. So the block starting at lamp 2 must be pressed. Press it: `1111000`.
- **Lamp 3 is on.** The only press left that reaches it starts at lamp 3, and pressing it would turn lamp 3 off. So do not press.
- **Lamp 4 is on.** Same reasoning: do not press the block at lamp 4.
- **Lamp 5 is off.** Press the block at lamp 5, lamps 5 to 7: `1111111`.
- **Lamps 6 and 7 are on.** No press.

3 presses. Notice that at no point did we have a real choice.

Observations:

- **The order of presses does not matter.** Each press flips some lamps. A lamp ends on or off depending only on how many presses covered it, not in which order. So a plan is just a set of blocks with a number of presses each.
- **Pressing a block twice does nothing.** The 2 presses flip the same lamps twice. In a best plan each block is pressed 0 or 1 times.
- **The leftmost undecided lamp has only 1 block left that can change it.** Walk from the left. When we reach lamp `i`, the blocks starting at lamps `1..i-1` are already decided. The blocks starting at `i+1` or later do not reach lamp `i`. So the block starting at lamp `i` is the only free choice that touches lamp `i`, and the current state of lamp `i` decides it.
- **So the plan is forced.** There is exactly 1 set of blocks that works, or none. The greedy walk does not just find a good plan, it finds the only plan, and so its count is the fewest.
- **It fails only near the end.** If lamp `i` is off and `i + k - 1 > n`, the block does not fit, nothing else can fix lamp `i`, and the answer is -1.

**A wrong turn first.** A learner who sees "turn all lamps on" often counts the off lamps, or the groups of off lamps, and tries to cover each group with blocks of `k`. On Example 1 the off lamps are lamp 1 and lamps 4 to 7. Lamp 1 needs 1 block. Lamps 4 to 7 are 4 lamps, which needs 2 blocks of 3. That gives 3, the right answer, but by luck. On `0110` with `k = 2`, the off groups are lamp 1 and lamp 4: 2 groups, so this method says 2 presses. Try it. Press lamps 1 to 2: `1010`. Press lamps 3 to 4: `1001`. **But this gives the wrong answer!** The press on lamps 1 to 2 also turned lamp 2 off. The forced walk gives `0110` → press 1..2 → `1010` → press 2..3 (lamp 2 is off) → `1100` → press 3..4 → `1111`: 3 presses. **Lesson: a flip is not a cover. A press changes on lamps too, so you must track what each press does to the lamps after the one you are fixing.**

**A second wrong turn.** Someone accepts the greedy walk but stops early: "when lamp `i` is off and the block does not fit, just press the lamps that remain and count it". On Example 2 that prints 3 instead of -1. **Lesson: a move that the rules do not allow is not a move. Check the edge of the row before you count a press.**

### Brute force

The walk is forced, so the simplest correct program follows it and really flips the lamps:

```
presses = 0
for i = 1 .. n:
    if lamp[i] is off:
        if i + k - 1 > n: print -1 and stop
        presses += 1
        for j = i .. i + k - 1:
            flip lamp[j]
print presses
```

It is correct by the observations above: at lamp `i` the string holds the true current state, because every earlier press has been applied to it.

How slow is it? Each press costs `k` flips, and there can be up to `n - k + 1` presses. The work is about `(n - k + 1) · k`. That is largest near `k = n / 2`: for `n = 5 · 10^5` and `k = 2.5 · 10^5`, about `250001 · 250000 ≈ 6.25 · 10^10` flips. The C++ version of this loop runs for more than 20 seconds on such a test, far over the 1 second limit. Even a random row with `k = n / 2` makes about `n / 4` presses, `3 · 10^10` flips.

Where is the waste? A press writes `k` lamps, but the walk only ever **reads** lamp `i` and then moves on to lamp `i + 1`. We do not need the whole row to be up to date. We only need to know, at each lamp, whether an odd or an even number of presses covers it.

### Optimal

This is where clue 1 and clue 2 come in. A press on lamps `i` to `i + k - 1` is a range update. Instead of writing all `k` lamps, write 2 marks:

- **At lamp `i`:** one more press starts covering lamps from here.
- **At lamp `i + k`:** that press stops covering lamps from here.

Then walk from left to right with a running value `cur`. At each lamp, first apply the marks that stop here, then read the lamp. That is exactly a difference array with a running prefix sum. Since we only care whether the count is odd or even, both the marks and the running value can be kept **mod 2**, and "add 1 mod 2" is "XOR with 1".

In 0-based terms (lamp `i + 1` is `s[i]`), with an array `stop` of size `n + 1`:

```
cur = 0, presses = 0
for i = 0 .. n - 1:
    cur ^= stop[i]              // presses that stopped covering before lamp i + 1
    now = s[i] ^ cur            // the lamp as it is right now
    if now == 0:
        if i + k > n: answer -1, stop
        presses += 1
        cur ^= 1                // this press covers lamp i + 1 onwards
        stop[i + k] ^= 1        // ... until just before index i + k
print presses
```

Note the check `i + k > n` in 0-based terms. The block covers indexes `i` to `i + k - 1`, so it fits when `i + k - 1 ≤ n - 1`, that is `i + k ≤ n`. The array `stop` has size `n + 1` so that `stop[i + k]` is safe even when the block ends at the last lamp.

Let's walk Example 1, `0110000`, `k = 3`. The columns are 0-based indexes.

| i | s[i] | stop[i] | cur after stop | now | action | presses |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | press, stop[3] ^= 1, cur = 1 | 1 |
| 1 | 1 | 0 | 1 | 0 | press, stop[4] ^= 1, cur = 0 | 2 |
| 2 | 1 | 0 | 0 | 1 | none | 2 |
| 3 | 0 | 1 | 1 | 1 | none | 2 |
| 4 | 0 | 1 | 0 | 0 | press, stop[7] ^= 1, cur = 1 | 3 |
| 5 | 0 | 0 | 1 | 1 | none | 3 |
| 6 | 0 | 0 | 1 | 1 | none | 3 |

Look at index 2. Two presses cover it, the ones from index 0 and index 1, so `cur` is `1 ^ 1 = 0`: flipped twice is not flipped. The lamp started on, and it is still on. At index 3 the first press stops (`stop[3] = 1`), so `cur` becomes 1: only the second press covers it, and the off lamp shows as on. All 7 values of `now` match the table we made by hand in "Understand The Problem".

Now Example 2, `0100`, `k = 3`:

- `i = 0`: `now = 0`. `0 + 3 ≤ 4`, so press: `cur = 1`, `stop[3] = 1`, presses = 1.
- `i = 1`: `now = 1 ^ 1 = 0`. `1 + 3 ≤ 4`, so press: `cur = 0`, `stop[4] = 1`, presses = 2.
- `i = 2`: `now = 0 ^ 0 = 0`. `2 + 3 = 5 > 4`: the block does not fit. Answer -1.

And Example 4, `01010`, `k = 3`, the one with 2 presses on 1 lamp:

- `i = 0`: off, press. `cur = 1`, `stop[3] = 1`, presses = 1.
- `i = 1`: `1 ^ 1 = 0`, press. `cur = 0`, `stop[4] = 1`, presses = 2.
- `i = 2`: `0 ^ 0 = 0`, press (`2 + 3 = 5 ≤ 5`). `cur = 1`, `stop[5] = 1`, presses = 3.
- `i = 3`: `cur ^= stop[3]` gives 0. `now = 1`. No press.
- `i = 4`: `cur ^= stop[4]` gives 1. `now = 0 ^ 1 = 1`. No press.

The answer is 3. At `i = 2` there are 2 presses still active, so a count would be 2. With the count, `0 ^ 2` is 2, which is not 0, and a careless program decides the lamp is on and skips the press. Taking parity, `cur` is 0, and the lamp is correctly off.

> **Note:** Every time a running value means "flipped or not", keep it as a parity: XOR with 1 to add a press, or take the count `% 2` before you use it. A count of 2 is the same as 0 for a lamp. Mixing the 2 is the most common bug in this problem.

**C++.**

```cpp
vector<int> stop(n + 1, 0);
int cur = 0;
long long presses = 0;
for (int i = 0; i < n; i++) {
    cur ^= stop[i];
    int now = (s[i] - '0') ^ cur;
    if (now == 0) {
        if (i + k > n) { presses = -1; break; }
        presses++;
        cur ^= 1;
        stop[i + k] ^= 1;
    }
}
```

`s[i] - '0'` turns the character into 0 or 1. The array `stop` has `n + 1` cells; a block that ends at the last lamp writes to `stop[n]`, which is read by nobody, but must exist.

**Java.**

```java
int[] stop = new int[n + 1];
int cur = 0;
long presses = 0;
for (int i = 0; i < n; i++) {
    cur ^= stop[i];
    int now = (s.charAt(i) - '0') ^ cur;
    if (now == 0) {
        if (i + k > n) { presses = -1; break; }
        presses++;
        cur ^= 1;
        stop[i + k] ^= 1;
    }
}
```

`new int[n + 1]` starts filled with zeros, so no press stops anywhere until we mark it. The row is read as 1 token with `in.next()`, because it has no spaces.

**Why is it correct?** At index `i`, `cur` is the XOR of all marks from the presses made so far, applied up to index `i`. A press made at index `p` added 1 at `p` and 1 at `p + k`, so it contributes 1 to `cur` exactly for `p ≤ i < p + k`, the indexes it covers. So `cur` is the parity of the presses that cover lamp `i + 1`, and `s[i] ^ cur` is its true state. The greedy choice is forced, as shown in the observations, so the count is the only possible plan's size, which is the fewest.

**Why must the answer be unique?** Suppose 2 different sets of blocks both turn every lamp on. Take the leftmost block that is in one set and not the other. Its first lamp is covered by the same blocks in both sets, except this one, so that lamp ends on in one plan and off in the other. That cannot be, so the 2 sets are equal. This is the same argument as the walk, said once more.

**Complexity boxes.** The brute force is O(n · k). What could be better? Sorting does not apply: the lamps must stay in their order. A sliding window looks tempting, because a press is a window of `k`, but a window answers questions about fixed blocks, not about which blocks to choose. The difference array is the tool for many range updates with point reads in order, and here we read in order. O(n) means O(1) work per lamp, which is what the walk does. We cannot do better than O(n), because every lamp must be read.

## Writing The Solution

The logic fits in 10 lines, so the risks are in the details. Sanity checks first:

- Is the row read as a string, not as numbers?
- Is `stop` of size `n + 1`?
- Is `cur ^= stop[i]` done **before** the lamp is read?
- Is the lamp's state `s[i] ^ cur`, with `cur` a parity (0 or 1), never a count?
- Is the fit check `i + k > n` (0-based), checked **before** counting the press?
- Does the press both flip `cur` now and mark `stop[i + k]` for later?
- Does the program print -1 and stop as soon as one lamp cannot be fixed?

**About the input size.** The row has up to `5 · 10^5` characters, about 500 KB. In C++ read it into a `std::string` with `cin >> s` after `ios::sync_with_stdio(false)`. In Java read it as 1 token with the `In` class; a `BufferedReader` line of 500 KB is no problem. In Python read the whole input with `sys.stdin.buffer.read().split()` and decode the third token.

**Test it against the brute force.** A small script that makes random rows with `n` up to 10 and every `k`, runs the brute force and the fast solution, and stops at the first difference, is a cheap way to gain trust. It finds the parity bug within a few tries on rows where blocks overlap, and the "press past the end" bug on almost any row that should give -1.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `k` and the row, keep `cur` and `stop`, decide each lamp, then print. The C version keeps `stop` as a `char` array, since each cell is 0 or 1. JavaScript uses a `Uint8Array` for the same reason and reads each lamp with `charCodeAt(i) - 48`, where 48 is the code of the character `0`.

## Testing / Reflection

Let's run the code on Sample 1. We watch each lamp as the walk reaches it: what it started as, how the presses still active change it, and whether we must press.

[[visual:lamp-panel-dry-run]]

The presses start at lamps 1, 2 and 5, and the code prints 3.

**Time complexity:** O(n). Each lamp gets 1 XOR with `stop`, 1 XOR with `cur`, and at most 1 press, all O(1). For `n = 5 · 10^5` that is a few million simple steps, against up to `6 · 10^10` flips for the brute force.

**Space complexity:** O(n) for the row and the `stop` array. It is possible to write the marks into a second copy of the row, but a separate array is clearer.

Interesting observations:

- **Forced moves make greedy exact.** The leftmost off lamp has only 1 block left that can fix it. When every step is forced, the greedy answer is the only answer.
- **Flips commute and cancel.** The order of presses does not matter, and 2 presses on 1 block cancel. These 2 facts turn a search over sequences into a choice of a set.
- **A difference array works mod 2.** The same start and stop marks that add 1 to a range in an earlier chapter flip a range here, with `^` in place of `+`.
- **Impossibility shows up only at the end.** Once the walk passes lamp `n - k + 1`, no more presses are allowed, and any off lamp after that means -1.
- **The answer never needs 64 bits.** It is at most `n - k + 1`.

How we tested it:

- The brute force, really flipping the lamps, checked every small test.
- Rows that are impossible only at the very last lamp catch programs that count a press past the end.
- Rows where 2 or more presses cover a lamp at once catch keeping a count instead of a parity.
- Rows with many presses next to each other catch a press that stops 1 lamp too late.
- `k = 1` (one press per off lamp), `k = n` (only the whole row) and `k = 2` check the 2 ends of `k`.
- 5 · 10^5 lamps with `k` from 2 · 10^5 to 3.3 · 10^5 and up to 2.5 · 10^5 presses catch the O(n · k) brute force.
- A row of 5 · 10^5 off lamps with `k = 1` gives the largest answer, 500000.

Common mistakes:

- Treating a press as "turn these lamps on", or counting groups of off lamps.
- Counting a press that does not fit inside the row instead of printing -1.
- Testing `s[i] ^ count` with a count of active presses instead of its parity.
- Marking the stop at `i + k + 1` (or `i + k - 1`), so each press covers the wrong number of lamps.
- Forgetting `cur ^= stop[i]` before the lamp is read, so a finished press keeps flipping lamps.
- Starting the walk at the right end with the left-end check, or mixing 0-based and 1-based indexes in `i + k > n`.

Related problems in this chapter: `stretch-peak-in-band-count` (another one-pass walk where the statement hides the tool), `product-without-own-mod` (a running value from the left combined with one from the right), and `farthest-cheaper-earlier-day` (a walk that keeps a summary of the prefix).

Interview follow-ups:

- **What if the goal is all lamps off?** Flip the test: press when the lamp is on. Or flip every character first and solve the same problem.
- **What if a press adds 1 to a dial with values 0 to `m - 1` instead of flipping?** The same walk works: at index `i`, the dial needs `(m - value) % m` presses of the block starting there. Keep the running total of presses mod `m` with the same difference array.
- **What if the row is a circle?** Then blocks can wrap, and the first lamp is no longer covered by only 1 block. Try both choices for a few starting blocks, or set up the problem as a system of equations mod 2.
- **What if you must print which blocks to press?** Record `i + 1` every time the walk presses. The set is unique, so any order of those blocks is a valid answer.
- **What if each block has a price, and you want the cheapest plan?** The set of blocks that works is unique, so there is nothing to choose: add the prices of the blocks the walk presses. Uniqueness turns an optimisation into a calculation.

**Revision card:** walk from the left; `cur ^= stop[i]`; lamp state is `s[i] ^ cur`; if it is off, press: needs `i + k ≤ n` (0-based) or the answer is -1, then `cur ^= 1`, `stop[i + k] ^= 1`, count it. O(n). Parity, not count.

**When every step of a walk has only 1 move left, the greedy answer is the only answer; when that move changes a whole range, mark where it starts and stops instead of writing the range.**
