## Problem

**For each fete you get the board readings `q[1..n]`, where `q[i]` should be the biggest ticket among the first `i` draws. Print any order `p` of the tickets 1 to `n` whose running maximum is exactly `q`, or print -1 if no order has these readings.**

```
Input:
3
5
3 3 4 5 5
3
2 2 2
4
1 3 2 4

Output:
3 1 4 5 2
-1
-1
```

In `3 1 4 5 2` the running maximum is `3, 3, 4, 5, 5`, the board. A board of `2 2 2` claims that the biggest of 3 different tickets is 2, which cannot be. A board of `1 3 2 4` goes down from 3 to 2, and a "biggest so far" never goes down.

## Understand The Problem

This is a **construction** problem with a twist: the input may be wrong. We must either rebuild a draw order that fits, or prove that none fits and print -1. When an order exists, usually many do, and a checker accepts any of them.

Let's name the 2 kinds of places on the board.

- **A jump:** place 1, or a place where `q[i] > q[i - 1]`. The board shows a new, bigger number.
- **A flat place:** a place where `q[i] = q[i - 1]`. The board did not change.

And let's name the numbers: `p[i]` is the ticket of draw `i`, and `q[i] = max(p[1], ..., p[i])` is what the board must show.

Here is Sample 1, place by place:

| place | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| q (board) | 3 | 3 | 4 | 5 | 5 |
| kind | jump | flat | jump | jump | flat |
| p (one answer) | 3 | 1 | 4 | 5 | 2 |

> **Note:** The sample prints `3 1 4 5 2`, but `3 2 4 5 1` has the same board and is accepted too. The checker recomputes the running maximum of whatever you print. Your output does not have to match the sample's numbers.

The shape of the solution, before we know it:

```
read t -> for each fete: read n and q -> check the board -> fill the jumps and the flat places -> print p or -1
```

### Questions about the input

- How many fetes? **From 1 to 10^4.**
- How many tickets? **From 1 to 10^5 per fete,** and at most 10^5 in all.
- What values can a reading have? **From 1 to `n`.** Nothing else is promised: the board can go down, stay too low, or never reach `n`.
- Do we need 64 bits? **No.** Every number is at most `10^5`.

### Questions about the output

- How many numbers? **Exactly `n`, using every ticket 1 to `n` once, or the single number -1.**
- Is the answer unique? **Often not.** Any order with the right running maximum is accepted.
- How big is the output? Up to `10^5` numbers, about 600 KB. Build it in 1 buffer.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

As always in this chapter, **small cases first, by hand.** Take `n = 3`. There are 6 orders:

| order p | board q |
|---|---|
| 1 2 3 | 1 2 3 |
| 1 3 2 | 1 3 3 |
| 2 1 3 | 2 2 3 |
| 2 3 1 | 2 3 3 |
| 3 1 2 | 3 3 3 |
| 3 2 1 | 3 3 3 |

Only 5 different boards appear: `1 2 3`, `1 3 3`, `2 2 3`, `2 3 3`, `3 3 3`. Every one of them goes up or stays, ends at 3, and has `q[1] ≥ 1`, `q[2] ≥ 2`, `q[3] ≥ 3`. Boards like `1 1 3` (place 2 shows 1), `2 2 2` (never reaches 3) or `3 2 3` (goes down) never appear. And `3 3 3` comes from 2 orders: the board does not tell us the order of the hidden tickets.

**Example 1:** `3 3 4 5 5` → `3 1 4 5 2`.

**Why this example?** It has both kinds of places. The jumps are forced, and the 2 flat places get the 2 tickets that no jump uses, 1 and 2.

**Example 2:** `2 2 2` → `-1`.

**Why this example?** The board never goes down, so a check for "going down" passes. But it says the biggest of 3 different tickets is 2. 3 different positive numbers always have a biggest of at least 3. This is the invariant `q[i] ≥ i`.

**Example 3:** `1 3 2 4` → `-1`.

**Why this example?** The board goes down. A "biggest so far" can only stay or grow, so this board is wrong, whatever comes later.

**Example 4:** `4 4 4 4` → `4 1 2 3`.

**Why this example?** Only 1 jump, at place 1, and 3 flat places. Any order of 1, 2, 3 after the 4 works, so this case has 6 right answers. It is also the case with the most filling work, which matters for the slow solution.

Observations:

- **At a jump the ticket is forced.** If the board jumps to `q[i]` at place `i`, the ticket drawn there is bigger than everything before, and it is now the biggest: it is exactly `q[i]`.
- **At a flat place the ticket is hidden.** It must be smaller than `q[i]` (otherwise the board would change), and it must not be a ticket used before.
- **Jump tickets are reserved.** A flat place must not take a ticket that a **later** jump needs. So the tickets split into 2 groups: the jump values, each with its fixed place, and the rest, which fill the flat places.
- **The counts match.** Jumps have different values (the board strictly grows at each jump), so there are exactly as many "rest" tickets as flat places. Every ticket gets used exactly once if each flat place gets 1 rest ticket.

**The invariant that proves -1.** 2 things can make the board impossible:

1. **It goes down:** `q[i] < q[i - 1]` for some `i`. The biggest so far never shrinks.
2. **It is too low:** `q[i] < i` for some `i`. The first `i` tickets are `i` different numbers from 1 upwards, so their biggest is at least `i`.

Note that 2 also covers "the board never reaches `n`": at the last place, `q[n] < n` breaks `q[n] ≥ n`. We will prove that these 2 checks are **all** we need: if the board never goes down and `q[i] ≥ i` everywhere, an order exists.

**A wrong turn first.** "A hidden ticket is probably the one just below the board", says someone looking at `4 4 4 4`: put `q[i] - 1` at each flat place. On Sample 1 that puts 2 at place 2 (fine) and 4 at place 5. **But this gives the wrong answer!** Ticket 4 was already drawn at place 3, so the guess fails, and the program prints -1 for a board that has an answer. **Lesson: at a flat place any unused ticket below the board will do, but you must pick one that is really free. A guessed formula is not a free ticket.**

**A second wrong turn.** Another solution marks a jump wherever the board **changes**, `q[i] ≠ q[i - 1]`, instead of where it **grows**. On `1 3 2 4` it treats the 2 at place 3 as a jump, draws ticket 2 there, and prints an order whose board is `1 3 3 4`. **But this gives the wrong answer!** The answer is -1. **Lesson: a running maximum only goes up. Check that first, and define a jump as `q[i] > q[i - 1]`.**

### Brute force

The plainest correct idea: try every order of the tickets and compare its board with `q`.

```
for each order p of 1..n:
    best = 0
    for i = 1..n: best = max(best, p[i]); compare best with q[i]
    if every place matches: print p and stop
print -1
```

It is correct, but `n!` orders is hopeless beyond about 10 tickets. Our brute force uses it for `n` up to 8 to check the fast solution on small tests.

There is also a slow way to run the **right** idea. At every flat place, look for the smallest free ticket by scanning from 1 again: skip every ticket that is used or reserved for a jump, and stop at the first free one. Each scan walks over all the tickets used before it. On a board like `n n n ... n` the flat place `k` scans about `k` tickets, so the total is about `1 + 2 + ... + n = n^2 / 2`, which is `5 · 10^9` for `n = 10^5`. In C++ that takes more than 4 seconds against a 1 second limit.

Where is the waste? The smallest free ticket only moves forward: once ticket 7 is used, it never becomes free again. So we can keep 1 pointer that remembers where the last scan stopped.

### Optimal

For each fete:

1. **Check the board goes up.** If `q[i] < q[i - 1]` anywhere, print -1.
2. **Mark the jump values.** `isRec[q[1]] = true`, and `isRec[q[i]] = true` whenever `q[i] > q[i - 1]`.
3. **Walk the places from left to right** with a pointer `v`, starting at 1:
   - At a jump, `p[i] = q[i]`.
   - At a flat place, move `v` forward past every jump value. Now `v` is the smallest ticket that is neither a jump value nor used. If `v ≥ q[i]`, print -1. Otherwise `p[i] = v` and move `v` 1 step on.

Let's run Example 1, `q = 3 3 4 5 5`. The jump values are 3, 4, 5.

| place | q | kind | v before | ticket | v after |
|---|---|---|---|---|---|
| 1 | 3 | jump | 1 | 3 | 1 |
| 2 | 3 | flat | 1 | 1 | 2 |
| 3 | 4 | jump | 2 | 4 | 2 |
| 4 | 5 | jump | 2 | 5 | 2 |
| 5 | 5 | flat | 2 | 2 | 3 |

The order is `3 1 4 5 2`. And Example 2, `q = 2 2 2`: the jump value is only 2. Place 1 takes 2. Place 2 takes `v = 1`, which is below 2. Place 3 moves `v` from 2 (a jump value) to 3, and `3 ≥ 2`: print -1. The greedy found the impossibility by itself, exactly where `q[3] = 2 < 3`.

And `q = 2 2 5 5 6 6`: jump values 2, 5, 6; the flat places 2, 4, 6 get 1, 3, 4, each below the board there (2, 5, 6). The order is `2 1 5 3 6 4`.

**Why is it correct?** If we print an order, it is right: jumps put the new biggest ticket, flat places put a smaller one, so the running maximum is `q`; every ticket is used at most once because the pointer only moves forward and skips jump values; and the counts match, so every ticket is used exactly once.

If we print -1 in step 3, no order exists. Let's count at a flat place `i`. Say the places `1..i` hold `r` jumps, so they hold `i - r` flat places, and `i - r - 1` of those come before place `i`. The latest jump value is `q[i]` itself, so `r - 1` jump values are below `q[i]`, and every later jump value is above it. So the tickets below `q[i]` that are not jump values number `(q[i] - 1) - (r - 1) = q[i] - r`. Each earlier flat place took a different one of them, because its ticket was below the board there, and the board there was at most `q[i]`. So the free non-jump tickets below `q[i]` number

```
(q[i] - r) - (i - r - 1) = q[i] - i + 1
```

That is at least 1 exactly when `q[i] ≥ i`. So step 3 gets stuck only at a place with `q[i] < i`, which our invariant already says is impossible. In the other direction, when every `q[i] ≥ i`, there is always a free ticket below the board, so the greedy never gets stuck and prints an order.

Let's test the formula `q[i] - i + 1` on our examples. In Example 4, `q = 4 4 4 4`, the flat places are 2, 3 and 4, with `4 - 2 + 1 = 3`, `4 - 3 + 1 = 2` and `4 - 4 + 1 = 1` free choices: 3 tickets to choose from at place 2, then 2, then 1. That is `3 · 2 · 1 = 6` orders, the 6 orders of 1, 2, 3 after the 4. In Example 2, `q = 2 2 2`, place 2 has `2 - 2 + 1 = 1` choice (ticket 1) and place 3 has `2 - 3 + 1 = 0` choices: stuck, -1. In Sample 3, `q = 1 1 3`, place 2 already has `1 - 2 + 1 = 0` choices. The formula predicts exactly where the greedy fails.

This counting also shows something nice: **any** free non-jump ticket below the board would do at each flat place, because the count `q[i] - i + 1` does not depend on which ones were used before. We take the smallest only because 1 pointer can find it in `O(1)` on average.

> **Note:** This is the chapter's pattern "fill greedily from one end": first place what is forced (the jumps), then fill the rest with the smallest unused values. The proof is a counting argument: at every step, enough free values are left.

**C++.**

```cpp
for (int i = 1; i < n; i++)
    if (q[i] < q[i - 1]) { bad = true; break; }
vector<char> isRec(n + 2, 0);
isRec[q[0]] = 1;
for (int i = 1; i < n; i++)
    if (q[i] > q[i - 1]) isRec[q[i]] = 1;
int v = 1;
for (int i = 0; i < n; i++) {
    if (i == 0 || q[i] > q[i - 1]) { p.push_back(q[i]); continue; }
    while (v <= n && isRec[v]) v++;
    if (v >= q[i]) { stuck = true; break; }
    p.push_back(v);
    v++;
}
```

The arrays are 0-based, so the condition `q[i] ≥ i + 1` hides inside `v >= q[i]`: we never test it separately, the greedy finds it.

**Java.**

```java
for (int i = 1; i < n; i++)
    if (q[i] < q[i - 1]) { bad = true; break; }
boolean[] isRec = new boolean[n + 2];
isRec[q[0]] = true;
for (int i = 1; i < n; i++)
    if (q[i] > q[i - 1]) isRec[q[i]] = true;
int v = 1;
for (int i = 0; i < n; i++) {
    if (i == 0 || q[i] > q[i - 1]) { p[i] = q[i]; continue; }
    while (v <= n && isRec[v]) v++;
    if (v >= q[i]) { stuck = true; break; }
    p[i] = v;
    v++;
}
```

`isRec` has size `n + 2` so that `v` can step to `n + 1` without going out of the array; then `v >= q[i]` is true and we print -1.

**How would you write the checker?** For each fete:

1. Decide by itself whether an order exists: the board never goes down, and `q[i] ≥ i` for every 1-based `i`. Do not trust the expected file for this.
2. If the output token is -1, accept only when no order exists.
3. Otherwise read exactly `n` tokens, check each is an integer from 1 to `n`, and that none repeats.
4. Walk them with a running maximum and compare it with `q[i]` at every place.
5. After the last fete, reject extra tokens.

All of it is `O(n)`. Our `checker.py` does exactly this. Writing it is also the best test of your understanding: if you can say precisely when the answer is -1, you have proved the problem.

**Complexity boxes.** The brute force is `O(n! · n)`, the rescan from 1 is `O(n^2)`. With 1 pointer, every ticket is passed at most once, so each fete is `O(n)`, and we cannot beat that since we read and print `n` numbers.

## Writing The Solution

Sanity checks before the code:

- Is the "goes down" check done before anything is built?
- Is a jump `q[i] > q[i - 1]` (grows), not `q[i] ≠ q[i - 1]` (changes)?
- Is place 1 always a jump?
- Are all jump values marked **before** the left-to-right walk, so that a flat place never takes a ticket a later jump needs?
- Does the pointer skip jump values and only move forward?
- Is the test at a flat place `v >= q[i]` (a free ticket must be strictly below the board)?
- Is `isRec` big enough for `v = n + 1`?
- Are the arrays reset for each fete?

**Reading the input.** Each fete has its own `n`, so the input is a stream of blocks of different lengths. Read `n`, then exactly `n` readings, and move on. In Python the simplest way is to read every token at once and keep a position `pos` that moves forward by `1 + n` for each fete. In C++ and Java, read `n` and fill a fresh array of size `n`. One more trap: when the "goes down" check fails early, the rest of that fete's readings are already read, so the next fete starts at the right place. If you check while reading, make sure you still read all `n` readings before you `continue`.

**Stress test it.** Make random small boards in 2 ways: as the running maximum of a random order (always valid), and as random non-decreasing sequences (often invalid). Run your solution, run the checker on its output, and compare the -1 verdict with the brute force. The second kind is important: random valid boards never test the -1 branch.

[[code-tabs]]

The C++ and Java code match step by step: the "goes down" check, marking the jump values, and 1 walk with the pointer `v`. The C version uses fixed arrays of size `10^5 + 3` and clears only the first `n + 2` cells of `isRec` for each fete. The JavaScript version uses a `Uint8Array` for the marks.

## Testing / Reflection

Let's run the code on Sample 1. Watch the pointer `v`: it gives out the free tickets 1 and 2 in order, and in the second fete it runs into 3, which is not below the board.

[[visual:lucky-draw-dry-run]]

The first fete gets `3 1 4 5 2`. The second fete fills place 2 with ticket 1, then finds no free ticket below 2 for place 3 and prints -1. The third fete stops at the first check, because the board goes down from 3 to 2.

Let's also check the first answer the way the checker does, from index 0. `p = 3 1 4 5 2`. Index 0: ticket 3, running maximum 3, board 3. Index 1: ticket 1, maximum stays 3, board 3. Index 2: ticket 4, maximum 4, board 4. Index 3: ticket 5, maximum 5, board 5. Index 4: ticket 2, maximum stays 5, board 5. Every ticket from 1 to 5 appears once, and every place matches: accepted. If we had printed `3 4 1 5 2` instead, index 1 would give a maximum of 4 against a board of 3, and the checker would reject it at that place with a clear message. Doing 1 such check by hand shows why the checker needs nothing but the input and your output.

**Time complexity:** `O(n)` per fete: 2 passes over `q` and 1 walk, and the pointer `v` moves at most `n + 1` steps in all. In total `O(t + sum of n)`, about `3 · 10^5` simple steps at the limits, against `5 · 10^9` for the rescan.

**Space complexity:** `O(n)` for `q`, `p` and the marks.

Interesting observations:

- **The board fixes the jumps and hides the rest.** All the freedom of the answer is in the flat places.
- **2 conditions decide everything.** Never down, and `q[i] ≥ i`. The second one is a pigeonhole argument: `i` different positive numbers have a maximum of at least `i`.
- **Any free ticket below the board works.** The count of free tickets below `q[i]` is `q[i] - i + 1` no matter what was chosen earlier. Choosing the smallest is only for speed.
- **A forward-only pointer turns `O(n^2)` into `O(n)`.** Whenever "the smallest unused value" only grows, keep a pointer instead of rescanning.
- **Reserve before you fill.** Marking the jump values first is what stops a flat place from stealing a ticket that a later jump needs.

How we tested it:

- The brute force, which tries every order, checked every small test (up to 8 tickets), with valid boards and with boards that go down, stay too low or stop below `n`.
- Boards that fall and climb back (`3 2 3`, `2 3 4 5 4`) catch defining a jump as any change.
- Boards that never go down but have `q[i] < i` in the middle or at the end (`1 1 4 4`, `2 2 3 3`) catch the missing below-check.
- Valid boards whose hidden tickets are not `q[i] - 1` (Sample 1) catch the "just below the board" guess.
- `q = n n ... n` and the running maximum of a random order with `n = 10^5` make the rescan from 1 run over 4 times the limit.
- 10^4 fetes of 10 tickets check resetting the arrays between fetes and the output format.

Common mistakes:

- Not checking that the board goes up.
- Calling a place a jump when the board changes instead of when it grows.
- Forgetting to reserve the jump values, so a flat place takes a ticket a later jump needs.
- Not checking that the free ticket is below the board.
- Guessing a formula for the hidden tickets instead of taking a free one.
- Rescanning from 1 at every flat place, which is `O(n^2)`.

Related problems in this chapter: `k-inversions-order` (another permutation built from left to right, spending a budget greedily), `no-fixed-point-order` (a permutation with a property at every place, and a small case that is -1) and `runs-binary-string` (place the forced skeleton first, then hide the spare pieces where they change nothing).

Interview follow-ups:

- **Print the lexicographically largest order instead.** At each flat place take the **largest** free ticket below the board. The count argument says this is also always safe, but now you need a structure for "largest free value below `q[i]`", like a sorted set or a stack of free values.
- **How many orders give this board?** At flat place `i` there are exactly `q[i] - i + 1` choices, independent of earlier choices. So the count is the product of `q[i] - i + 1` over the flat places (modulo a prime if it is large).
- **What if the board shows the running minimum instead?** Mirror everything: jumps go down, the forced ticket is `q[i]`, and a flat place needs a free ticket **above** the board, with the condition `q[i] ≤ n - i + 1`.
- **What if both the running maximum and the running minimum are given?** Each place is then forced by one of them or must fit strictly between them, and the counting check needs a little more care.
- **What if some readings are missing (shown as 0)?** Now you choose the readings too; a greedy that keeps the board as low as allowed is a good start, and small cases by hand will show the rule.

**Revision card:** -1 iff `q` goes down or `q[i] < i`; jumps (`q[i] > q[i - 1]`) are forced to `q[i]`; mark them, then fill the flat places left to right with the smallest unused non-jump ticket from 1 pointer, which must be below `q[i]`; `O(n)`.

**When the data fixes some places, place those first and reserve their values; then fill the free places greedily, and prove with a count that enough values are always left.**
