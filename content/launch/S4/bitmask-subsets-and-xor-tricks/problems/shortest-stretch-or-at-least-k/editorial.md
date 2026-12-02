## Problem

**For each of `t` children, given `n` day codes `a[1..n]` and a target `k`, print the length of the shortest stretch of consecutive days whose OR `a[l] | ... | a[r]` is at least `k`, or -1 if there is none. Badge `b` is worth `2^b` points, so the OR of a stretch is the value of its certificate.**

```
Input:
1
8 11
6 1 8 2 4 9 0 3

Output:
2
```

The child needs 11 points. No single day is worth that much: the best day, day 6, has code 9. Days 5 and 6 together give `4 | 9 = 13`, which is at least 11. So the shortest stretch has 2 days.

## Understand The Problem

Let's not jump to code. 3 small things in this statement decide whether a solution is right, so let's look at each.

**1. "At least `k`" compares numbers.** The certificate is worth `a[l] | ... | a[r]` points, and we compare that number with `k`. In Sample 1, `13 = 1101` and `11 = 1011`. 13 does not contain bit 1, which 11 has, and still `13 ≥ 11`, so the stretch counts. A higher bit outweighs all lower bits together: `2^3 = 8` is more than `2^0 + 2^1 + 2^2 = 7`. So a stretch with a high enough badge passes even if it misses some of the smaller badges of `k`.

Here is that comparison bit by bit, from the top, the way we compare 2 numbers written with the same number of digits:

| bit | 3 | 2 | 1 | 0 |
|---|---|---|---|---|
| 13 | 1 | 1 | 0 | 1 |
| 11 | 1 | 0 | 1 | 1 |

Bit 3 is equal. At bit 2, 13 has a 1 and 11 has a 0, so 13 is bigger, and the lower bits no longer matter. The lower bits only decide when all the higher bits are equal. This is the same rule as comparing 2 dates or 2 words in a dictionary: the first place where they differ decides.

**2. A longer stretch is never worth less.** Adding a day to a stretch can add badges, never remove them. More bits never make a number smaller. So:

- **Fact 1:** if `a[l..r]` reaches `k`, then every stretch that contains it, like `a[l - 1..r]` or `a[l..r + 1]`, also reaches `k`.
- **Fact 2:** for a fixed end `r`, the OR grows (or stays) as the start `l` moves left.

**3. There are many children.** Each child has their own days and their own `k`. Nothing carries over from one child to the next: a child with a great diary does not help the child after them, and a window left over from the last child must not count for the next one. The days of all children together are at most `2 · 10^5`, so the total work must be about linear in that sum, not in `t` times something big.

> **Note:** In an interview, ask: "Does 'at least `k`' mean the number is at least `k`, or that every bit of `k` is present?" Here it is the number. Also ask about `k = 0`: a stretch must have at least 1 day, so with `k = 0` every single day works and the answer is 1, not 0.

The shape of the solution, before we know it:

```
for each child: read n, k and a[1..n] -> find the shortest good stretch in about O(30 · n) -> print its length or -1
```

### Questions about the input

- How many children? **From 1 to 10^4.**
- How many days per child? **At least 1,** and all children together have at most 2 · 10^5 days.
- How big are `k` and the codes? **From 0 to 2^30 - 1, that is 1073741823.** 30 bits, bits 0 to 29.
- Can a code be 0? **Yes:** a day with no badge.
- Can `k` be 0? **Yes.** Then any 1 day is enough.
- Can `k` be larger than every OR? **Yes.** Then the answer is -1.

### Questions about the output

- How many lines? **1 per child, `t` lines.**
- What range? **From 1 to `n`, or -1.** A length is never 0, because a stretch has at least 1 day.
- When is it -1? **Exactly when the OR of all `n` days is below `k`,** by Fact 1: the whole diary contains every stretch, so if the whole diary fails, every stretch fails.
- Type? Lengths and codes fit in a 32-bit `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `k = 11`, codes `6 1 8 2 4 9 0 3` → `2`.

**Why this example?** It has no single day that reaches `k`, several stretches of length 3 that do, and 1 stretch of length 2 that reaches `k` without having every bit of `k`. It also has a quiet day (code 0) near the end. Big enough to need care, small enough for a table.

**Example 2:** 3 children: `k = 0` with `0 0 0` → `1`; `k = 16` with `1 2 4 8` → `-1`; `k = 7` with `4 0 2 0 1` → `5`.

**Why this example?** It packs the 3 edge answers into 1 input. `k = 0` gives 1 even though every code is 0. `1 | 2 | 4 | 8 = 15` is below 16, so there is no answer. And the last child needs bits 2, 1 and 0, which sit on days 1, 3 and 5, so the whole diary is the only good stretch. Having several children in 1 input also checks that nothing from one child leaks into the next.

**Example 3:** `k = 12` with `4 4 8` → `2`.

**Why this example?** Badge 2 is earned on 2 days in a row. When day 1 leaves the stretch `4 4 8`, the OR stays 12, because day 2 still has badge 2. A solution that "removes" day 1 by clearing its bits wrongly thinks the OR drops to 8.

**Example 4:** `k = 100` with `3 120 5 96` → `1`.

**Why this example?** `120 = 1111000` and `100 = 1100100`. 120 lacks bit 2, which 100 has, yet `120 ≥ 100`, so day 2 alone is enough. It is the "compare numbers, not bits" point with 1 day.

Let's start from index 0 and solve Example 1 the plain way. We write the codes 0-based as `a[0..7] = 6 1 8 2 4 9 0 3`. In binary they are `0110 0001 1000 0010 0100 1001 0000 0011`. For each start, grow the stretch with a running OR until it reaches 11, and stop there, because by Fact 1 a longer stretch from the same start is only longer.

- `l = 0`: `6`, `6 | 1 = 7`, `7 | 8 = 15 ≥ 11`. Length 3. Best so far: 3.
- `l = 1`: `1`, `1 | 8 = 9`, `9 | 2 = 11 ≥ 11`. Length 3.
- `l = 2`: `8`, `8 | 2 = 10`, `10 | 4 = 14 ≥ 11`. Length 3.
- `l = 3`: `2`, `2 | 4 = 6`, `6 | 9 = 15 ≥ 11`. Length 3.
- `l = 4`: `4`, `4 | 9 = 13 ≥ 11`. Length 2. Best so far: 2.
- `l = 5`: `9`, `9 | 0 = 9`, `9 | 3 = 11 ≥ 11`. Length 3.
- `l = 6`: `0`, `0 | 3 = 3`, and the days run out. No good stretch from here.
- `l = 7`: `3`, and the days run out. None.

The answer is 2. This is our brute force.

Observations:

- **For each start, only the first good end matters.** Going further only makes the stretch longer.
- **Turn it around: for each end `r`, only the latest good start matters.** Call it `L(r)`: the largest `l` with OR of `a[l..r]` at least `k`. By Fact 2, every start to the left of `L(r)` is also good, and every start to the right is not. The best stretch ending at `r` has length `r - L(r) + 1`.
- **`L(r)` never moves left as `r` grows.** If `a[L(r)..r]` is good, then `a[L(r)..r + 1]` is good too, by Fact 1. So `L(r + 1) ≥ L(r)`. In Example 1: `L(2) = 0`, `L(3) = 1`, `L(4) = 2`, `L(5) = 4`, `L(6) = 4`, `L(7) = 5`, and `L(0)`, `L(1)` do not exist.
- **So the good window slides only to the right.** That is the shape of a two-pointer, sliding-window solution: the right end moves 1 step at a time, and the left end moves right when it can.
- **The answer is -1 exactly when the whole diary fails.** Then no `L(r)` exists.

Picture the 2 pointers on Example 1. The right pointer `r` walks 0, 1, 2, ..., 7, 1 step per round. The left pointer sits at 0 while the window is not yet good, then follows `L(r)`: 0, 1, 2, 4, 4, 5. It sometimes stands still (at `r = 6`, the quiet day) and sometimes jumps 2 steps (at `r = 5`, when day 5 brings bits 0 and 3 at once), but it never steps back. That is why the total work is about 2 walks over the days, not `n` walks.

**A wrong turn first.** "At least `k` points" sounds like "has all the badges `k` asks for". So a natural plan is to test `(OR & k) == k`: every bit of `k` is in the OR. On Example 1 the stretch `4 9` gives `13 & 11 = 9`, not 11, so the plan rejects it, and the shortest stretch it accepts has length 3. **But this gives the wrong answer!** 13 is more than 11, so the 2-day stretch counts, and the answer is 2. Having every bit of `k` is enough to be at least `k`, but it is not needed: 1 higher bit beats all the lower ones. **Lesson: "at least" is a comparison of numbers. "Contains all the bits" is a comparison of sets. Read which one the statement asks for, and test with a number that has a higher bit but misses a lower one.**

**A second wrong turn.** We have the sliding window. Moving the right end is easy: `cur = cur | a[r]`. Moving the left end needs the opposite: take day `l` out of the OR. A first try is `cur = cur & ~a[l]`, or even `cur = cur ^ a[l]`, as if OR could be undone like a sum. Try Example 3, `4 4 8` with `k = 12`. At `r = 2` the window is all 3 days and `cur = 12`. To test whether day 0 can leave, the plan computes `12 & ~4 = 8 < 12` and keeps day 0. **But this gives the wrong answer!** Day 1 also has badge 2, so the OR of `4 8` is still 12, and the answer is 2, not 3. The `^` version is worse: `12 ^ 4 = 8` here too, and for a code with bits not in `cur` at all it would even add bits. **Lesson: OR forgets how many days gave each bit. To take a day out, we must remember, for every bit, how many days in the window have it.**

### Brute force

From every start, grow until good:

```
best = -1
for l = 0 .. n - 1:
    acc = 0
    for r = l .. n - 1:
        acc = acc | a[r]
        if acc >= k:
            best = min(best, r - l + 1)   (or r - l + 1 if best is -1)
            break
print best
```

It is correct: for each start it finds the shortest good stretch from that start, by Fact 1, and the overall shortest is the shortest of those.

How slow is it? It is fast when good stretches are short, because each start stops early. But when no stretch is good, or only very long ones are, each start walks to the end. For `n = 2 · 10^5` that is about `n^2 / 2 = 2 · 10^10` steps. In our tests, a diary of 2 · 10^5 codes below 512 with `k` above their OR, and a diary of zeros with bit 0 on the first day and bit 9 on the last, take the C++ version about 8 seconds each, against a 1 second limit. On small tests it is a fine checker.

Where is the waste? When start `l` walks to day `r` and start `l + 1` begins again from scratch, it recomputes almost the same ORs. The observation that `L(r)` only moves right says we never need to go back: both ends can move forward only.

### Optimal

**Idea: a sliding window `a[l..r]` that is always the shortest good stretch ending at `r` (when one exists).** For each `r`:

1. Add day `r` to the window.
2. While the window has more than 1 day and the window without day `l` is still good, remove day `l` and move `l` right.
3. If the window is good, `r - l + 1` is a candidate for the answer.

Step 2 makes `l` equal to `L(r)` whenever a good stretch ends at `r`: it stops exactly at the first start whose removal would make the window bad. And because `L(r)` only moves right, the left end never has to move back.

**The tool: a count per bit.** Keep `cnt[b]` = the number of days in the window whose code has bit `b`. Then:

- **Adding day `r`:** for each bit `b` of `a[r]`, `cnt[b]++`. The OR is `cur | a[r]`.
- **The OR without day `l`:** a bit leaves the window with day `l` only if day `l` is the only day that has it, that is, if bit `b` is in `a[l]` and `cnt[b] == 1`. Collect those bits in `lost`. The OR without day `l` is `cur ^ lost`. (Every bit of `lost` is in `cur`, so `^` simply clears them.)
- **Removing day `l`:** for each bit `b` of `a[l]`, `cnt[b]--`, then `cur = cur ^ lost`.

The count tells us how many days hold a bit, which is exactly what OR forgets.

**Why "more than 1 day"?** The loop runs while `l < r`. If we allowed removing the last day, the window would become empty with OR 0, and with `k = 0` the code would happily report a length of 0. A stretch has at least 1 day, so the window always keeps day `r`. With `k = 0` the window shrinks to `[r, r]` and every `r` gives length 1, which is right.

**Why does the window stay correct even when `cur < k`?** If no good stretch ends at `r`, then even the full window is bad, so the OR without day `l` is bad too (it is smaller or equal), and Step 2 does nothing. The window just grows. Later, when a day brings the missing bits, the window can shrink again. No good stretch is missed, because a good stretch ending at `r` must start at or before `L(r)`, and our `l` never passes `L(r)`.

**A wrong turn inside the window.** With the counts in place, someone writes Step 2 as `if` instead of `while`: "after adding day `r`, try to drop 1 day from the left". On Example 1 at `r = 5`, the window is days 2..5 with OR 15. Day 2 can leave (the OR stays 15), and the `if` version stops there, with days 3..5 and length 3. **But this gives the wrong answer!** Day 3 can leave too, giving days 4..5, OR 13, length 2, and no later day gives a stretch that short again. The `if` version prints 3. A new day can bring several bits at once, so several old days can become useless at once. **Lesson: when the right end moves 1 step, the left end may need to move many steps. Shrink until the condition fails, not 1 step.**

Let's walk Example 1, `k = 11`. We show the window after Steps 1 and 2 for each `r`.

| r | a[r] | window after shrinking | OR | good? | best |
|---|---|---|---|---|---|
| 0 | 6 | days 0..0 | 6 | no | -1 |
| 1 | 1 | days 0..1 | 7 | no | -1 |
| 2 | 8 | days 0..2 | 15 | yes, length 3 | 3 |
| 3 | 2 | day 0 leaves (OR stays 11): days 1..3 | 11 | yes, length 3 | 3 |
| 4 | 4 | day 1 leaves (14): days 2..4 | 14 | yes, length 3 | 3 |
| 5 | 9 | day 2 leaves (15), day 3 leaves (13): days 4..5 | 13 | yes, length 2 | 2 |
| 6 | 0 | day 4 cannot leave (9 < 11): days 4..6 | 13 | yes, length 3 | 2 |
| 7 | 3 | day 4 leaves (11), day 5 cannot (3 < 11): days 5..7 | 11 | yes, length 3 | 2 |

Let's check 2 rows with the counts. At `r = 3` the window is days 0..3, codes `6 1 8 2`, so `cnt[0] = 1` (day 1), `cnt[1] = 2` (days 0 and 3), `cnt[2] = 1` (day 0), `cnt[3] = 1` (day 2), and `cur = 15`. Can day 0 leave? Its code 6 has bits 1 and 2. Bit 1 has `cnt[1] = 2`, so it stays; bit 2 has `cnt[2] = 1`, so it leaves: `lost = 4`. The OR without day 0 is `15 ^ 4 = 11 ≥ 11`: day 0 leaves. Can day 1 leave next? Its code 1 has bit 0 with `cnt[0] = 1`, so `lost = 1` and the OR would be `11 ^ 1 = 10 < 11`: day 1 stays. The window is days 1..3.

At `r = 6` the window is days 4..6, codes `4 9 0`, and `cur = 13`. Day 4 has bit 2 with `cnt[2] = 1`, so `lost = 4`, and `13 ^ 4 = 9 < 11`: day 4 stays. The quiet day 6 changed nothing, and the window is just 1 day longer, length 3. The best stays 2.

The answer is 2, the same as the brute force. Look at how `l` moves: 0, 0, 0, 1, 2, 4, 4, 5. It never goes back.

> **Note:** The window must be cleared for each child: `cnt` back to all zeros, `cur = 0`, `l = 0`, `best = -1`. If `cnt` keeps the days of the last window of the previous child, a bit can look shared when it is not. Then `lost` is too small, a day is dropped though it held the only copy of a bit, and the answer comes out too short. Example 2 has 3 children in 1 input for exactly this reason.

**C++.**

```cpp
int cnt[30] = {0};   // cnt[b] = how many days of the window a[l..r] have bit b
int cur = 0;         // the OR of the window a[l..r]
int l = 0;
int best = -1;       // the shortest length found so far; -1 = none yet
for (int r = 0; r < n; r++) {
    for (int b = 0; b < 30; b++)   // add day r: count each of its bits
        if (a[r] >> b & 1) cnt[b]++;
    cur |= a[r];
    while (l < r) {
        int lost = 0;   // the bits only day l has: they leave with it
        for (int b = 0; b < 30; b++)
            if ((a[l] >> b & 1) && cnt[b] == 1) lost |= 1 << b;
        if ((cur ^ lost) < k) break;   // without day l the OR drops below k: keep day l
        for (int b = 0; b < 30; b++)   // remove day l
            if (a[l] >> b & 1) cnt[b]--;
        cur ^= lost;
        l++;
    }
    if (cur >= k) {   // a[l..r] is the shortest stretch ending at day r with OR >= k
        int length = r - l + 1;
        best = (best == -1) ? length : min(best, length);
    }
}
```

`int cnt[30] = {0};` sits inside the loop over children, so it starts at zero for every child. Note the parentheses in `(cur ^ lost) < k`: in C++ the comparison `<` binds tighter than `^`, so without them the code would compute `cur ^ (lost < k)`.

**Java.**

```java
int[] cnt = new int[30];   // cnt[b] = how many days of the window a[l..r] have bit b
int cur = 0;               // the OR of the window a[l..r]
int l = 0;
int best = -1;             // the shortest length found so far; -1 = none yet
for (int r = 0; r < n; r++) {
    for (int b = 0; b < 30; b++)   // add day r: count each of its bits
        if ((a[r] >> b & 1) == 1) cnt[b]++;
    cur |= a[r];
    while (l < r) {
        int lost = 0;   // the bits only day l has: they leave with it
        for (int b = 0; b < 30; b++)
            if ((a[l] >> b & 1) == 1 && cnt[b] == 1) lost |= 1 << b;
        if ((cur ^ lost) < k) break;   // without day l the OR drops below k: keep day l
        for (int b = 0; b < 30; b++)   // remove day l
            if ((a[l] >> b & 1) == 1) cnt[b]--;
        cur ^= lost;
        l++;
    }
    if (cur >= k) {   // a[l..r] is the shortest stretch ending at day r with OR >= k
        int length = r - l + 1;
        best = (best == -1) ? length : Math.min(best, length);
    }
}
```

In Java the test `(a[r] >> b & 1) == 1` must be written out, because an `int` is not a `boolean`. `new int[30]` inside the loop over children gives fresh zeros for every child.

**Why is it correct?** We show that after Step 2 for end `r`, if some good stretch ends at `r`, then `l = L(r)`. Before Step 2, `l ≤ L(r)`: it was at most `L(r - 1)` after the previous step, and `L(r - 1) ≤ L(r)`. Step 2 moves `l` right exactly while the window without day `l` is good, that is, while `l + 1 ≤ L(r)`. So it stops at `l = L(r)`. The window `a[L(r)..r]` is the shortest good stretch ending at `r`, and the answer is the shortest of those over all `r`. If no good stretch ends at `r`, nothing is recorded, which is right. The counts make every OR exact, so every test in Step 2 is exact.

**How much work?** Each day enters the window once and leaves at most once. Each test in Step 2 either removes a day or ends the loop, so there are at most `n` removing tests and `n` failing tests in all. Each step looks at 30 bits. So the total is about `30 · 4 · n` simple steps, O(30 · n), about `2.4 · 10^7` for `2 · 10^5` days. In Example 1 the left end moves 5 times in all (from day 0 to day 5), and the shrink loop fails 7 times, once for each `r` from 1 to 7, so 12 tests for 8 days. A single `r` can cost more, like `r = 5` with 3 tests, but the total over all `r` stays linear, because a day that has left never comes back.

**A second way: the ORs ending at `r` with their latest starts.** The chapter's other tool works here too. For each end `r`, the different ORs of stretches ending at `r` form a short list, at most 31 values, as in the distinct-OR problem of this chapter. Keep, next to each value, the latest start that gives it. The new list is `(a[r], r)`, then `(x | a[r], s)` for each old `(x, s)`, and when 2 neighbours have the same value keep the one with the later start. Then `L(r)` is the start of the first value in the list that is at least `k`, since the values grow as the start moves left. In Example 1 at `r = 5`, the stretches ending there have the ORs 9 (start 5), 13 (start 4), and 15 (starts 3, 2, 1 and 0). The list with latest starts is `(9, 5)`, `(13, 4)`, `(15, 3)`. The first value at least 11 is 13, with start 4, so `L(5) = 4` and the length is 2, the same as the window found. That is also O(31 · n). We teach the window here because the counting trick, "remember how many days hold each bit", is the general way to take a day out of an OR, and it carries over to windows that must keep a fixed size.

**Complexity boxes.** The brute force is O(n^2). Binary search on the length also works: "is there a good stretch of length `m`?" is monotone in `m` by Fact 1, and each check can slide a window of fixed size `m` with the same bit counts in O(30 · n), for O(30 · n log n) in all. The sliding window removes the `log n`: O(30 · n), and we cannot do better than reading the input.

## Writing The Solution

If the counts are clear, the loop is short. Sanity checks first:

- Is everything reset for each child: `cnt`, `cur`, `l` and `best`?
- Does the shrink loop run only while `l < r`, so the window keeps at least 1 day?
- Is `lost` made only from bits of `a[l]` with `cnt[b] == 1`?
- Is the comparison `(cur ^ lost) < k` in parentheses (C++, Java, JavaScript)?
- Is the test `cur >= k`, a comparison of numbers, and not `(cur & k) == k`?
- Is the answer recorded after the shrink loop, and only when `cur >= k`?
- Is -1 printed when nothing was recorded?

**About the input size.** The largest tests have 2 · 10^5 short codes in total, close to 900 KB of input, and one test has 10^4 children of 20 days each. C++ uses `ios::sync_with_stdio(false)` with `cin.tie(nullptr)`, Java the small `In` class, and both collect the `t` answers in 1 string before printing.

**About many children.** With up to 10^4 children, the cost of the reset matters. Clearing 30 counts per child is 3 · 10^5 steps in all, nothing. But a solution that allocates and clears an array of size 2 · 10^5 for every child, "to be safe", does 2 · 10^9 steps for 10^4 children, and that alone is too slow. Size every per-child structure by that child's `n`, or by the 30 bits, never by the largest possible `n`. The C reference keeps 1 array of 200001 codes for all children and simply overwrites the first `n` of them.

**Test it against the brute force.** Make random inputs with up to 4 children, up to 9 days each, codes up to 31 and `k` up to 40, run the window and the brute force on each, and stop at the first difference. Small codes give many shared bits and many quiet days. The `(OR & k) == k` test fails within a few tries, the `& ~a[l]` removal fails as soon as 2 days share a bit, and a missing reset fails as soon as a child follows one whose window kept some days.

[[code-tabs]]

The 5 references are the same window. Python visits only the set bits of a code: `low = x & -x` is the lowest set bit, `low.bit_length() - 1` its index, and `x ^= low` removes it, so a code with 3 bits costs 3 steps instead of 30. C++, Java and C loop over all 30 bits, which is simpler and fast enough there. The difference matters in Python: on 2 · 10^5 codes below 1024, the set-bits loop does about 5 steps per code instead of 30, and the whole test runs in about half a second, well under the 3 second limit. C reads the numbers with a small `getchar` loop. In JavaScript, `|`, `^`, `>>` and `&` work on 32-bit integers, which is exact for codes below `2^30`, and `cnt` is an `Int32Array` cleared with `fill(0)` for each child.

## Testing / Reflection

Let's run the code on Sample 1. We watch the window: each time a day leaves from the left, and each time the window is good after the shrinking, with the shortest length so far.

[[visual:badge-window-dry-run]]

The window first becomes good at days 1 to 3 (length 3), slides to days 2 to 4 and 3 to 5, then drops 2 days at once when day 6 comes in and becomes days 5 to 6, OR 13, length 2. After that it grows to 3 days and slides again, and the shortest length stays 2. The code prints 2.

**Time complexity:** O(30 · n) per child, since each day enters and leaves the window at most once and each step looks at 30 bits. Over all children that is O(30 · 2 · 10^5), about `2.4 · 10^7` simple steps, against up to `2 · 10^10` for the brute force.

**Space complexity:** O(n) for the codes of a child and O(30) for the counts.

Interesting observations:

- **A window works because the condition is monotone.** "OR ≥ k" can only become true, never false, as a stretch grows. That 1 fact makes the latest good start move only right.
- **OR has no inverse.** Sums can be undone by subtraction, XOR by XOR, but OR and AND forget how many items gave a bit. A count per bit restores what OR forgets.
- **Numbers, not sets.** `≥ k` is weaker than "has every bit of `k`", because 1 higher bit outweighs all the lower ones.
- **The window never becomes empty.** Keeping `l ≤ r` handles `k = 0` without a special case.
- **A two-pointer method needs a reason.** Here the reason is that `L(r)` never moves left. Before writing any window, find the fact that makes the left end move in 1 direction; without it, the window can silently skip the answer.
- **The answer is -1 exactly when the OR of the whole diary is below `k`.** A quick first check, if you want one, but the window finds it anyway.
- **The same skeleton as a sum window.** For "shortest stretch with sum at least `k`" with non-negative numbers, the window code is identical except that adding is `+=` and removing is `-=`. Here adding is `|=` and removing needs the counts. The window logic, and the proof that `l` only moves right, do not change.

How we tested it:

- The brute force, growing from every start, checked every small test.
- Sample 1 and tests where `k` is a high bit plus 1 catch the `(OR & k) == k` reading.
- Example 3, tests built from pairs of equal codes, and codes where 1 bit is on many days catch removing with `& ~a[l]`.
- Sample 2, an edge test with 2 children, and tests with up to 10^4 children catch a missing reset between children.
- `k = 0` tests check the answer 1, including all-zero codes; tests with `k` above the whole OR check -1.
- A diary of zeros with bit 0 on the first day and bit 9 on the last needs the whole diary: the answer is `n`, up to 2 · 10^5.
- 2 · 10^5 codes with `k` out of reach, the same long-answer diary, and sparse codes catch the O(n^2) brute force.

Common mistakes:

- Testing `(cur & k) == k` instead of `cur >= k`.
- Removing a day with `cur & ~a[l]` or `cur ^ a[l]`.
- Not resetting the counts for each test case.
- Letting the window become empty, which prints 0 for `k = 0`.
- Writing `cur ^ lost < k` without parentheses in C++, Java or JavaScript.
- Recording the length before the shrink loop, which gives a stretch that is too long.
- Shrinking with `if` instead of `while`, so only 1 day leaves per new day.
- Allocating a full-size array for every child, which is slow with 10^4 children.

Related problems in this chapter: `distinct-or-of-stretches` (the at most 31 different ORs ending at each day, the second method above), `or-sum-of-stretches` (the sum of the ORs of all stretches, by counting per bit) and `best-and-of-k-picks` (a greedy from the top bit for AND).

Interview follow-ups:

- **What if you must count the stretches with OR at least `k`?** For each `r`, every start `l ≤ L(r)` is good, so add `L(r) + 1` (0-based) whenever a good stretch ends at `r`. Use 64 bits: the count reaches about `2 · 10^10`.
- **What about the longest stretch with OR below `k`?** "OR < k" can only become false as a stretch grows, so the same window works the other way: shrink from the left while the window is bad, and record the length while it is good.
- **What about the shortest stretch with AND at most `k`?** AND only loses bits as a stretch grows, so "AND ≤ k" is monotone too. Use the same counts: a bit is in the AND of the window when `cnt[b]` equals the window length.
- **What if the stretch must have exactly OR `k`?** Then the condition is not monotone any more. Use the list of at most 31 ORs ending at each `r`, each with its range of starts, and look for the value `k` in it.
- **What if the codes are 64-bit?** Use 64 counts and `long long` / `long`. The window and the proof do not change.
- **What if the stretch must have exactly `m` days, and you want the largest OR among them?** Slide a window of fixed size `m`: add day `r`, remove day `r - m`, both with the counts, and read the OR from the counts (bit `b` is in the OR when `cnt[b] > 0`). This is where the counting trick is the only simple way, since there is no shrinking to choose.
- **What if days can be updated between questions about different `k`?** Then a fixed window is not enough. A segment tree of ORs answers "OR of a range" in O(log n), and a binary search for `L(r)` on it gives O(n log^2 n) or better with a walk down the tree.

**Revision card:** OR only grows as a stretch grows, so the latest good start only moves right; slide a window with `cnt[b]`; day `l` takes away its bits with `cnt[b] = 1`; shrink while `l < r` and `(cur ^ lost) >= k`; record `r - l + 1` when `cur >= k`; reset per test; O(30 · n).

**When a window condition is monotone but the operation cannot be undone, keep a count for each bit: the counts remember what the OR forgets, and the window can slide.**
