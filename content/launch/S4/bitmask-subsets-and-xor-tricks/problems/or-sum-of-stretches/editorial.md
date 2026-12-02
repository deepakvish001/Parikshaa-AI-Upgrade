## Problem

**Given `n` board patterns `a[0..n-1]`, each below `2^30`, print the sum of `a[l] | a[l + 1] | ... | a[r]` over all stretches `0 ≤ l ≤ r ≤ n − 1`.**

```
Input:
5
5 0 8 2 16

Output:
193
```

There are 15 stretches. For example, boards 1 to 3 glow `0 | 8 | 2 = 10`, board 1 alone glows 0, and all 5 boards glow `5 | 0 | 8 | 2 | 16 = 31`. The 15 glows add up to 193.

## Understand The Problem

The task asks for 1 number, but it hides a lot of work: there are `n(n + 1) / 2` stretches, and each has its own OR. Let's be sure what is being added.

- **A pattern** is a number below `2^30`. Lamp `b` of a board is on when bit `b` of its pattern is 1. Bits are numbered from 0, the lowest bit first.
- **A stretch** is a run of boards next to each other, from `l` to `r`, with at least 1 board.
- **The glow** of a stretch is the OR of its patterns. Bit `b` of the glow is 1 when **at least 1** board of the stretch has bit `b`.
- **The answer** adds the glow of every stretch, each once.

Here are the 5 boards of Sample 1 in binary, the highest bit on the left:

| board | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| pattern | 5 | 0 | 8 | 2 | 16 |
| binary | 00101 | 00000 | 01000 | 00010 | 10000 |

Take the stretch from board 1 to board 3: the patterns `0, 8, 2`. Lamp 3 is on in board 2 and lamp 1 in board 3, so the glow has bits 3 and 1: `8 + 2 = 10`. Board 1 alone is dark, so its glow is 0.

> **Note:** OR only switches bits on, never off. Adding a board to a stretch can keep the glow the same or make it bigger, never smaller. This is the opposite of XOR, which can go down, and it is the property that makes counting "how often a bit is on" easy.

The shape of the solution, before we know it:

```
read n and the patterns -> for each bit, count something about runs -> combine into 1 number -> print it
```

### Questions about the input

- How many boards? **From 1 to 1.3 · 10^5.**
- How big is a pattern? **From 0 to 2^30 − 1.** It fits in an `int`.
- Can a pattern be 0? **Yes.** A dark board adds no lamp, but it still makes stretches longer.
- Can patterns repeat? **Yes.**

### Questions about the output

- What is printed? **1 number.**
- Can it be 0? **Yes,** when every board is dark.
- How big can it be? Each glow is at most `2^30 − 1`, and there are at most `n(n + 1) / 2` stretches. For `n = 1.3 · 10^5` that is `8450065000` stretches, so the answer is at most `8450065000 · 1073741823`, about `9.07 · 10^18`. The largest signed 64-bit number is `9223372036854775807`, about `9.22 · 10^18`. **It fits, but only just.** That is why the limit on `n` is `1.3 · 10^5`: with `1.5 · 10^5` boards the worst case would pass `2^63 − 1`. Use `long long` in C++ and `long` in Java for the answer, and for every count that goes into it.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few by hand.

**Example 1:** Sample 1, patterns `5 0 8 2 16` → `193`.

**Why this example?** Every lamp from 0 to 4 is on in some board, but in only 1 board each, at different places: at the start (lamps 0 and 2), in the middle (lamps 3 and 1) and at the end (lamp 4). And board 1 is dark. So every lamp has a different set of dark runs around it.

**Example 2:** 1 board, `7` → `7`.

**Why this example?** There is exactly 1 stretch, the board alone. The answer is the pattern itself.

**Example 3:** `1073741823 0 1073741823` → `5368709115`.

**Why this example?** `1073741823 = 2^30 − 1` has all 30 lamps on. Of the 6 stretches only board 1 alone is dark; the other 5 glow `1073741823`. The total, `5 · 1073741823 = 5368709115`, is more than `2^31 − 1`, so a 32-bit answer fails, and bit 29 must be counted.

**Example 4:** `4 0 0 0 0 0` → `24`.

**Why this example?** Only board 0 is lit, with lamp 2 (worth 4). A stretch glows 4 exactly when it includes board 0, which is when it starts at board 0: 6 stretches, so `6 · 4 = 24`. The 5 dark boards at the end form 1 long run that touches the last board, which is where a common bug hides.

**Example 5:** `3 3 3 3` → `30`.

**Why this example?** Every board has lamps 0 and 1 and nothing else, so every stretch glows exactly 3. There are `4 · 5 / 2 = 10` stretches, so the answer is 30. In the run view, lamps 0 and 1 have no dark board at all: every dark run has length 0, `zero = 0`, and both lamps glow in all 10 stretches. Lamps 2 to 29 are dark on every board: 1 run of length 4, `zero = 10`, and they glow nowhere. The 2 extreme cases of the formula in 1 small test.

Let's do Example 1 the slow way first, so we have a number to trust. For each start, extend to the right with a running OR and add it:

- Start 0: `5`, `5 | 0 = 5`, `5 | 8 = 13`, `13 | 2 = 15`, `15 | 16 = 31`. Sum `69`.
- Start 1: `0`, `8`, `10`, `26`. Sum `44`.
- Start 2: `8`, `10`, `26`. Sum `44`.
- Start 3: `2`, `18`. Sum `20`.
- Start 4: `16`. Sum `16`.

`69 + 44 + 44 + 20 + 16 = 193`.

Now the same answer bit by bit. Each glow is the sum of `2^b` over the lamps on in it. So the answer is, for each lamp `b`, `2^b` times the number of stretches in which lamp `b` glows. Let's count those for lamp 3 (worth 8), which is on only on board 2.

Counting "glows" directly is awkward: a stretch glows if it contains **any** board with lamp 3. Counting the opposite is easy: a stretch is dark for lamp 3 when **every** board in it has lamp 3 off. Such a stretch must lie completely inside a run of boards without lamp 3. For lamp 3 the boards without it are `0, 1` and `3, 4`: 2 runs of length 2. A run of length 2 holds `2 · 3 / 2 = 3` stretches. So `3 + 3 = 6` stretches are dark for lamp 3, and `15 − 6 = 9` glow. They add `9 · 8 = 72`.

The other lamps the same way:

- Lamp 0 (worth 1), on only on board 0: the dark run is boards 1 to 4, length 4, holding `4 · 5 / 2 = 10` stretches. `15 − 10 = 5` glow. Adds `5`.
- Lamp 1 (worth 2), on only on board 3: dark runs of length 3 (boards 0 to 2) and 1 (board 4): `6 + 1 = 7`. `15 − 7 = 8` glow. Adds `16`.
- Lamp 2 (worth 4), on only on board 0: like lamp 0, `5` stretches. Adds `20`.
- Lamp 4 (worth 16), on only on board 4: dark run of length 4 (boards 0 to 3): `10`. `5` glow. Adds `80`.

`5 + 16 + 20 + 72 + 80 = 193`. The same total, and no stretch was formed.

Observations:

- **A sum of ORs splits into a sum over bits.** OR, like XOR, has no carries. Each bit can be counted on its own and then weighted by `2^b`.
- **"At least 1" is hard to count; "none" is easy.** A stretch with no board having bit `b` lies inside a run of boards without bit `b`.
- **A run of length `L` holds `L(L + 1) / 2` stretches.** It has `L` stretches of length 1, `L − 1` of length 2, and so on, down to 1 of length `L`: `L + (L − 1) + ... + 1`.
- **Different runs never share a stretch.** A board with bit `b` sits between them, and any stretch crossing it contains that board. So the dark counts of the runs just add up.
- **The total number of stretches is `n(n + 1) / 2`.** The stretches that glow are that minus the dark ones.

**A wrong turn first.** Someone tries to copy the XOR trick from `xor-pair-sum-total`: "for bit `b`, take `ones` boards with the bit and multiply by something". For example, "each board with bit `b` lights every stretch that contains it, and a board at position `i` is in `(i + 1) · (n − i)` stretches", so they add `(i + 1) · (n − i) · 2^b` for each lit board. On Example 3, `1073741823 0 1073741823`, board 0 is in 3 stretches and board 2 is in 3, so every bit gets `6` stretches and the answer comes out `6 · 1073741823`. **But this gives the wrong answer!** The stretch `0..2` contains both lit boards and is counted twice, yet it glows only once. The true count is 5. OR is "at least 1", and adding per lit board counts a stretch once for every lit board in it. **Lesson: when the condition is "at least 1", count the complement, "none", and subtract.**

**A second wrong turn.** With the run idea, someone writes the loop "when a board has bit `b`, close the current run and add `run · (run + 1) / 2`". On Example 4 for lamp 2, board 0 has the bit and closes an empty run, and then the 5 dark boards build a run of 5 that is never closed, because no board with the bit comes after it. The dark count stays 0, so all 21 stretches seem to glow: `21 · 4 = 84`. **But this gives the wrong answer!** The answer is 24; the 15 stretches inside the dark tail are lost. **Lesson: a run can end at the end of the array, not only at a separator. After the loop, close the last run.**

### Brute force

The plain way is exactly the hand run.

```
total = 0
for l = 0 .. n - 1:
    cur = 0
    for r = l .. n - 1:
        cur |= a[r]
        total += cur
print total
```

It is clearly correct: every stretch is visited once, and its OR is built by adding 1 board at a time. With a 64-bit `total` it never overflows.

How slow is it? It visits all `n(n + 1) / 2` stretches: `8.45 · 10^9` at `n = 1.3 · 10^5`. Each step is 1 OR and 1 addition, but the next step needs the result of the previous 1, so the CPU cannot overlap them well. On our machine the C++ version needs about 4 seconds against a 1 second limit. It checks the small tests.

Where is the waste? The brute force asks "what is the OR of this stretch?" `8 · 10^9` times. The answer only needs, for each of 30 bits, 1 count: in how many stretches is the bit on. And each count comes from the runs of 1 bit, which take 1 pass to find.

### Optimal

Let `total = n(n + 1) / 2`. For each bit `b` from 0 to 29:

1. Walk the boards with `run = 0` and `zero = 0`.
2. If board `i` has bit `b`, the current run of dark boards ends: `zero += run · (run + 1) / 2`, then `run = 0`.
3. Otherwise `run += 1`.
4. After the last board, close the last run: `zero += run · (run + 1) / 2`.
5. The bit glows in `lit = total − zero` stretches. Add `lit · 2^b` to the answer.

```
answer = sum over b of (n(n + 1) / 2 − sum over dark runs of L(L + 1) / 2) · 2^b
```

Let's run lamp 1 of Example 1 through the loop. Boards `5, 0, 8, 2, 16`; only board 3 (pattern 2) has bit 1.

- Board 0: no bit 1, `run = 1`.
- Board 1: no, `run = 2`.
- Board 2: no, `run = 3`.
- Board 3: yes. `zero += 3 · 4 / 2 = 6`, `run = 0`.
- Board 4: no, `run = 1`.
- End: `zero += 1 · 2 / 2 = 1`, so `zero = 7`.

`lit = 15 − 7 = 8`, and lamp 1 adds `8 · 2 = 16`. That matches the hand count.

**A small speed-up we use.** Bits above the largest pattern are off on every board. For such a bit, the whole row is 1 dark run of length `n`, so `zero = total` and `lit = 0`. The reference stops at the highest bit of the largest pattern, as in the other per-bit problems of this chapter. The answer does not change, and the dry run shows only the 5 bits that Sample 1 uses.

**Why the types matter here.** `run` can be as long as `n = 1.3 · 10^5`. Then `run · (run + 1)` is about `1.7 · 10^10`, far above `2^31 − 1`. In a test where the patterns are below `2^16`, bits 16 to 29 are off on every board, so each of those bits has 1 run of length `n`. A solution that keeps `run` in an `int` and multiplies in `int` gets garbage for every such bit. So `run`, `zero`, `lit` and the answer are all 64-bit.

> **Note:** The answer for the test "2^30 − 1, 0, 2^30 − 1, 0, ..." with `1.3 · 10^5` boards is `9073118404350000000`, only about `1.5 · 10^17` below `2^63 − 1`. A careful check of the bound is not paranoia here: it decided the limit on `n`.

**C++.**

```cpp
long long total = (long long)n * (n + 1) / 2;
long long ans = 0;
for (int b = 0; (mx >> b) > 0; b++) {
    long long zero = 0, run = 0;
    for (long long x : a) {
        if ((x >> b) & 1) { zero += run * (run + 1) / 2; run = 0; }
        else run++;
    }
    zero += run * (run + 1) / 2;
    ans += (total - zero) * (1LL << b);
}
```

`(long long)n * (n + 1)` casts before multiplying; `n * (n + 1)` in `int` would overflow at once for `n = 1.3 · 10^5`.

**Java.**

```java
long total = (long) n * (n + 1) / 2;
long ans = 0;
for (int b = 0; (mx >> b) > 0; b++) {
    long zero = 0, run = 0;
    for (long x : a) {
        if (((x >> b) & 1) == 1) { zero += run * (run + 1) / 2; run = 0; }
        else run++;
    }
    zero += run * (run + 1) / 2;
    ans += (total - zero) * (1L << b);
}
```

In Java, `(x >> b) & 1` is a `long`, so it is compared with `1` explicitly: Java does not treat numbers as true or false.

**Why is it correct?** For a fixed bit `b`, every stretch is either dark (no board has bit `b`) or lit. A dark stretch contains no board with bit `b`, so it lies inside exactly 1 maximal run of boards without bit `b`, and every stretch inside such a run is dark. The loop finds every maximal run once, including the last 1, and adds the number of stretches inside it. So `zero` is exactly the number of dark stretches, and `total − zero` is the number of stretches whose OR has bit `b`. Each of those adds `2^b` to its glow, and the glow is exactly the sum of those bits, so adding `lit · 2^b` over all bits gives the sum of all glows.

**Another way to count the lit stretches.** Instead of the dark runs, count by the **first** lit board: a stretch whose first board with bit `b` is at position `i` starts after the previous lit board `p` (so in `p + 1..i`) and ends anywhere from `i` on (so in `i..n − 1`). That is `(i − p) · (n − i)` stretches, and every lit stretch has exactly 1 first lit board. It gives the same numbers: in Example 1 for lamp 3, the only lit board is `i = 2` with `p = −1`, so `3 · 3 = 9`. Both ways are `O(n)` per bit; the runs version is the one this chapter uses.

**Complexity boxes.** The brute force is `O(n^2)`. The per-bit runs are `O(30 · n)`: about `3.9 · 10^6` steps at the limits. We must read every board, so `O(n)` is the floor, and 30 is the fixed number of bits.

## Writing The Solution

Sanity checks first:

- Is `total` computed in 64 bits, with the cast before the multiplication?
- Is the run closed both when a lit board ends it and after the last board?
- Is `run` reset to 0 after it is closed?
- Are `run`, `zero` and the answer 64-bit?
- Does the bit loop reach bit 29 (or the highest bit of the largest pattern)?
- Is the bit tested with `(x >> b) & 1`, not `x & b`?

**About JavaScript.** The answer can reach about `9 · 10^18`, but JavaScript numbers are exact only up to `2^53 ≈ 9 · 10^15`. The counts of stretches are below `10^10`, so they are fine as plain numbers. The JavaScript reference turns each `lit` into a `BigInt` and adds `lit · 2^b` as a `BigInt`.

**What the overflow looks like.** Take 1.3 · 10^5 boards with patterns below `2^16`. For bit 20, every board is dark, so `run` reaches 130000. In `int`, `run · (run + 1)` is `16900130000`, which wraps to `16900130000 − 3 · 4294967296 = 4015228112`, and as a signed `int` that is `−279739184`. Halved, it is about `−1.4 · 10^8` instead of `8450065000`, so the bit seems to glow in about `8.6 · 10^9` stretches when it glows in none. 14 such bits, each wrong by a huge amount, and no error message.

**Test it against the brute force.** Random tests with up to 300 boards check the formula. The most useful small patterns are sparse ones: mostly dark boards with a few lit ones, so that runs are long and the tail run is often dark. Random 30-bit patterns check bit 29. The big tests with 16-bit patterns check the `int` run product, and the alternating full and dark boards make the largest answer.

[[code-tabs]]

The C++ and Java code match step by step: read the boards and the largest pattern, then for each bit walk the boards, close every dark run (the last 1 too), and add `(total − zero) · 2^b` to a 64-bit answer. The C version does the same with `long long`. The JavaScript version adds each part as a `BigInt`.

## Testing / Reflection

Let's run the code on Sample 1. We watch 1 lamp at a time: how many stretches are dark for it, how many glow, and what it adds.

[[visual:board-glow-dry-run]]

The 5 lamps glow in 5, 8, 5, 9 and 5 of the 15 stretches, and add 5, 16, 20, 72 and 80, for a total of 193.

**Time complexity:** `O(30 · n)`: 1 pass over the boards for each bit. For `n = 1.3 · 10^5` that is about `3.9 · 10^6` steps, against about `8.45 · 10^9` for the brute force.

**Space complexity:** `O(n)` for the patterns; the counters are `O(1)`.

Interesting observations:

- **Complement counting.** "At least 1 lit board" is the complement of "no lit board", and the second is a clean product of runs. Many counting problems become easy this way.
- **The same per-bit idea, a different count.** For the pair XOR sum, the count was `ones · zeros`. For stretch ORs it is `total − sum of L(L + 1) / 2`. For stretch ANDs it would be the runs of boards **with** the bit.
- **OR only grows.** Along a fixed start, the running OR changes at most 30 times. That is the key of the harder problems `distinct-or-of-stretches` and `shortest-stretch-or-at-least-k`.
- **The bound decided the limit.** `n(n + 1) / 2 · (2^30 − 1)` fits in signed 64 bits for `n = 1.3 · 10^5` and not for `1.5 · 10^5`.
- **Runs end in 2 ways.** At a separator and at the end of the array. Forgetting the second is a classic.

How we tested it:

- The brute force checked every small test, with up to 300 boards.
- A dark run that reaches the last board (Example 4, Sample 1 for lamps 0 and 2) catches the forgotten last run.
- 16-bit patterns on 1.3 · 10^5 boards make runs of length `n` for bits 16 to 29 and catch an `int` run product.
- Full patterns next to dark boards use bit 29 and give the largest answer, about `9.07 · 10^18`.
- All-dark boards give 0, and equal boards give `total` times the pattern.
- 1.3 · 10^5 boards make the running OR from every start run out of time.

Common mistakes:

- Not closing the last run.
- Counting per lit board, which counts a stretch once for each lit board in it.
- `run · (run + 1) / 2` or `n · (n + 1) / 2` in 32 bits.
- Forgetting bit 29, or testing bits with `x & b`.
- Keeping the answer in a JavaScript number above `2^53`.

Related problems in this chapter: `xor-pair-sum-total` (per-bit counting over pairs, with `ones · zeros`), `distinct-or-of-stretches` (how many different ORs the stretches have, using that the OR changes at most 30 times along a start) and `shortest-stretch-or-at-least-k` (the shortest stretch whose OR reaches a target).

Interview follow-ups:

- **What if the question is the sum of the AND of every stretch?** For each bit, a stretch has it in its AND when every board has it: count the runs of boards **with** bit `b`, and add `L(L + 1) / 2 · 2^b` for each run.
- **What if it is the sum of the XOR of every stretch?** Per bit, count the stretches with an odd number of boards having the bit: with prefix parities, that is (prefixes with parity 0) · (prefixes with parity 1), the empty prefix included.
- **What if only stretches of length exactly `k` count?** Use a sliding window of length `k` with a counter per bit: the window's OR has bit `b` when the counter is above 0.
- **What if boards change between questions?** Keep, for each bit, a structure of the dark runs, for example a sorted set of lit positions per bit; changing 1 board touches at most 30 sets.
- **What if the patterns can have 60 bits?** The answer can pass 64 bits; use 128-bit integers or a modulus.
- **What if you must count the stretches whose OR equals the OR of the whole row?** Such a stretch must contain, for every lamp of the full OR, at least 1 board with it. For each right end the valid starts form a prefix `0..s(r)`, and `s(r)` only moves right as `r` grows, so 2 pointers with a counter per bit find all of them in `O(30 · n)`.

**Revision card:** per bit `b`: `zero` = sum over runs of boards without bit `b` of `L(L + 1) / 2` (close the last run); `lit = n(n + 1) / 2 − zero`; answer = sum of `lit · 2^b`; `O(30 · n)`; everything 64-bit; the answer reaches about `9.07 · 10^18`.

**When you must count the things that contain at least 1 special item, count the things that contain none, and subtract from the total.**
