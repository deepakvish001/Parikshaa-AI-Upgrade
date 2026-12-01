## Problem

**For each of `t` test cases, a move doubles 1 number of your choice. Print the smallest number of moves that makes all `n` numbers equal, or -1 if it can never happen.**

```
Input:
3
3
3 6 3
2
5 7
1
8

Output:
2
-1
0
```

In `3 6 3`, double each `3` once: `6 6 6`, 2 moves. In `5 7`, doubling gives `10, 20, 40, ...` from 5 and `14, 28, 56, ...` from 7, and these lists never meet. `8` is a single number, which is already "all equal" with 0 moves.

## Understand The Problem

In our own words: we have `n` positive numbers. A move picks 1 number and multiplies it by 2. We may do as many moves as we like, on any numbers, in any order. We want all numbers equal, with as few moves as possible. If no number of moves works, we print `-1`.

The phrases that matter:

- **"doubles 1 dish".** A move multiplies by exactly 2. Nothing ever gets smaller, and we never multiply by 3 or add anything.
- **"the smallest number of moves".** It is not enough to say "possible". We also need the count, and the cheapest count, not just any working plan.
- **"or -1".** Some test cases are impossible. Our answer must say so with `-1`, not with a huge number of moves.
- **"`n = 1`" is allowed.** 1 number is already equal to itself: 0 moves.
- **"`a_i ≥ 1`".** Every number is positive. That matters: `0` doubled stays `0`, and `0` has no odd part at all, so the whole idea below would need a special case. The constraints spare us that.
- **"the sum of `n` is at most 5 · 10^4" and "`a_i ≤ 10^9`".** Each number can be doubled only about 30 times before it passes 10^9, so the answer is at most about 5 · 10^4 · 30 = 1.5 · 10^6. It fits in a 32-bit `int`, but we use a 64-bit counter anyway, because it costs nothing.

The budget: the plan "try every target value" has too many targets if we think of all integers. We need to know which targets are even possible, and which 1 of them is the cheapest.

This chapter sorts easy problems into families. This 1 is a **parity and powers of 2** problem. A move multiplies by 2, so the factor 2 is what changes, and the rest is what stays.

> **Note:** The first question to ask when a move multiplies by 2: split each number into an odd part and a power of 2. Which part can the move change, and which part can it never touch?

## Coming Up With The Solution

**The first question to ask:** what does doubling never change?

Every positive integer can be written in exactly 1 way as `x · 2^e`, where `x` is odd and `e ≥ 0`. We get it by dividing by 2 while the number is even. For example `12 = 3 · 2^2`, `40 = 5 · 2^3`, `7 = 7 · 2^0`, `8 = 1 · 2^3`. Let us call `x` the **odd part** and `e` the **power**.

Doubling `x · 2^e` gives `x · 2^(e+1)`. The odd part stays `x`. Only the power goes up by 1. So the odd part of each number is fixed forever. That is our invariant. We test it on small cases.

**Example 1:** `3 6 3` → 2.

**Why this example?** It is the first sample. The odd parts are 3, 3, 3: all equal. The powers are 0, 1, 0. Doubling each `3` once raises its power to 1, and all numbers become `6`. 2 moves. Could 1 move be enough? With 1 move, at least 1 of the 2 threes is still 3, and the `6` cannot shrink. So no.

**Example 2:** `5 7` → -1.

**Why this example?** The odd parts are 5 and 7. Doubling never changes them. If the 2 numbers were ever equal, they would have the same odd part, because the split into odd part and power is unique. So they are never equal: `-1`. We did not have to try any doublings; the invariant answered.

**Example 3:** `3 12` → 2.

**Why this example?** Here the small number is not half of the big one. `3 = 3 · 2^0` and `12 = 3 · 2^2`. The odd parts match. `3` must climb from power 0 to power 2: `3 → 6 → 12`, 2 moves. A quick guess like "each smaller number needs 1 move" says 1, which is wrong. The number of moves for a number is the **difference of powers**, not 1.

**Example 4:** `3 9` → -1.

**Why this example?** `3` divides `9`, so it is tempting to say "3 can grow into 9". But doubling 3 gives `6, 12, 24, ...`: we jump over 9. The odd parts are 3 and 9, different. Divisibility is not the right test; equal odd parts is.

**Example 5:** `1 2 4` → 3.

**Why this example?** The powers are 0, 1, 2, and the largest is 2. The `1` needs 2 moves, the `2` needs 1 move, the `4` needs 0. Total 3. A guess like "largest power minus smallest power" gives 2, which forgets that the middle number also has to move.

Let us put the 5 examples in 1 table, with each number split into its odd part and its power.

| numbers | split | odd parts equal? | answer |
|---|---|---|---|
| `3 6 3` | `3·2^0, 3·2^1, 3·2^0` | yes | 2 |
| `5 7` | `5·2^0, 7·2^0` | no | -1 |
| `3 12` | `3·2^0, 3·2^2` | yes | 2 |
| `3 9` | `3·2^0, 9·2^0` | no | -1 |
| `1 2 4` | `1·2^0, 1·2^1, 1·2^2` | yes | 3 |

How do we split a number by hand? Take `40`. It is even, so divide: `20`, power 1. Even again: `10`, power 2. Again: `5`, power 3. `5` is odd, so we stop: `40 = 5 · 2^3`. The code does exactly the same.

**The guess:** write each number as `x_i · 2^(e_i)`. If the odd parts `x_i` are not all equal, the answer is `-1`. Otherwise, let `E` be the largest power. The answer is the sum of `E - e_i` over all numbers.

Before we code it, we prove it. The chapter's warning applies here very directly: the 3 samples fit at least 2 different wrong formulas.

**The tempting wrong turn.** Look at the samples. In every sample with a real answer, each smaller number is exactly half of the largest one, so the answer equals "the count of numbers smaller than the largest". That is a natural guess: "every number below the top needs 1 doubling". It passes all 3 samples. **But this gives the wrong answer!** On `3 12` it prints 1. The correct answer is 2, because 3 must double twice. The samples happened to contain only gaps of 1 power, so the pattern "1 move each" looked true. The hidden tests contain numbers like `1` next to `536870912 = 2^29`, where 1 number needs 29 moves.

### Brute force

Every common final value must be reachable from the first number, so it is `a_1 · 2^k` for some `k ≥ 0`. Try `k` from 0 up to 64. For each target that is at least the largest number, double every number step by step while it is below the target, count the moves, and check that each number lands exactly on the target. Keep the cheapest.

```
best = -1
for k in 0 .. 64:
    target = a[0] * 2^k
    if target < max(a): continue
    moves = 0; ok = true
    for v in a:
        while v < target: v = v * 2; moves += 1
        if v != target: ok = false
    if ok and (best == -1 or moves < best): best = moves
answer best
```

It simulates the moves one by one, so its answers are easy to trust. In Python the numbers can grow past 2^64 without overflow. We use it in the stress test.

### Optimal

We prove 2 things: when the answer is `-1`, and what the smallest count is otherwise.

**Proof, part 1: different odd parts mean `-1`.** Every move keeps the odd part of the number it doubles. So after any moves, number `i` still has odd part `x_i`. If all numbers end up equal to some value `T`, then `T` has a single odd part, and the split `T = x · 2^e` is unique. So every `x_i` equals the odd part of `T`, and all odd parts are equal. Turned around: if 2 odd parts differ, no sequence of moves works.

**Proof, part 2: with equal odd parts `x`, the answer is the sum of `E - e_i`.** Any common final value `T` has odd part `x`, so `T = x · 2^F` for some `F`. Number `i` reaches `T` only by doubling exactly `F - e_i` times, which needs `F ≥ e_i`. So `F ≥ E`, the largest power, and the total number of moves is the sum of `F - e_i`. This sum grows by `n` for each extra 1 in `F`. So the smallest total is at `F = E`, where `T` is the largest number itself. The number with the largest power never moves, and each other number climbs to it.

Let us check part 2 on `1 2 4`, where `E = 2`. With `F = 2` the moves are 2 + 1 + 0 = 3. With `F = 3`, the common value is 8, and the moves are 3 + 2 + 1 = 6, which is 3 more, 1 for each of the 3 numbers. Every step up in `F` adds `n` moves, exactly as the proof says.

Both parts together give exactly our guess. Notice that the proof also tells us **why** the largest number is the target: numbers can only grow, so nobody can meet below the largest number, and going above it costs every number more.

```
for each v in a:
    e = 0
    while v is even: v = v / 2; e += 1
    store (odd part v, power e)
if the odd parts are not all equal: answer -1
E = the largest power
answer = sum of (E - e) over all numbers
```

Each number is divided by 2 at most 29 times, since `2^30 > 10^9`. So the work is `O(n · 30)` per test case, which is `O(n)` with a small constant.

**Wrong turn 2: divisibility instead of odd parts.** A program that checks "each number divides the largest" and then doubles while it fits passes every sample. On `3 9` it decides "3 divides 9, fine", doubles 3 to 6, sees that 12 would pass 9, stops, and prints 1. **But this gives the wrong answer too!** The 3 never became 9; the correct answer is `-1`. The program should have checked that it actually landed on the target. Equal odd parts is the clean test, and it needs no landing check.

**Wrong turn 3: the spread of powers.** Another program counts "largest power minus smallest power". On `3 6 3` from sample 1 it prints 1, but 2 numbers need 1 move each: 2. Every number below the top pays for its own climb, so we must add up all the gaps.

> **Note:** A sample that fits your formula does not test your formula. Before you submit, invent a case where the formula's parts are far apart, like `3 12` (a gap of 2 powers) or `1 2 4` (3 different powers).

**Is there an overflow risk?** Not in the reference solution: we only divide. But a solution that simulates the doublings in a 32-bit `int` must be careful. If it doubles a number "until it reaches the largest", a number that never lands on the largest can jump past 2^31 and wrap to a negative value. In C++ that is undefined behaviour, and in Java it silently wraps. Dividing down to the odd part avoids the question entirely.

**C++ details.** Read with `cin` after `ios::sync_with_stdio(false)`. Use `int` for the numbers; they fit (at most 10^9). Keep the total in `long long`; it fits in `int` here, but the habit is free. A neat way to find the power is `__builtin_ctz(x)`, the count of trailing zero bits; the odd part is then `x >> e`. The loop with `x % 2 == 0` is just as fast for 30 steps.

**Java details.** Read with a fast reader. `Integer.numberOfTrailingZeros(x)` gives the power, and `x >> e` the odd part. Keep the total in a `long`. Build the output in a `StringBuilder`.

## Writing The Solution

A checklist from the statement, before typing:

- Do we split every number into its odd part and its power of 2?
- Do we print `-1` as soon as 2 odd parts differ, and not a count?
- Is the target the largest power, and do we add `E - e_i` for **every** number?
- Does `n = 1` print 0?
- Do we reset everything between test cases?

[[code-tabs]]

All 5 versions strip the factors of 2 with a short loop. The Python version stores the pairs `(odd part, power)` in a list, which makes the dry run easy to follow. The C++, Java, C and JavaScript versions keep 2 arrays and add the gaps at the end.

## Testing / Reflection

Let us watch the code on sample 1: `3 6 3`, `5 7` and `8`.

[[visual:doubling-dry-run]]

In `3 6 3`, the numbers split into `3 · 2^0`, `3 · 2^1` and `3 · 2^0`. The odd parts are all 3, the largest power is 1, and the gaps are 1, 0 and 1: answer 2. In `5 7`, the odd parts 5 and 7 differ: `-1`. In `8 = 1 · 2^3`, there is 1 number, the gap is 0: answer 0.

First, run the 3 samples. They pass even for the "1 move per smaller number" guess and for the divisibility guess, so we add hand tests that break both:

- `3 12` → 2. Breaks "1 move each".
- `3 9` → -1. Breaks divisibility.
- `1 2 4` → 3. Breaks "largest power minus smallest power".
- `1 536870912` → 29. The largest possible climb, `2^29`.
- `1000000000 999999999` → -1. The largest numbers, odd parts `1953125` and `999999999`.

Then the stress test: the brute force against our solution on many small test cases. Our generator builds each number as an odd part from a short list times a power of 2 from `2^0` to `2^5`, so both answers, `-1` and real counts, appear often.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 rounds matched for us. The same loop with the "1 move per smaller number" program fails in round 1. A random generator would rarely give matching odd parts, so it would test almost only the `-1` side; building the numbers from chosen odd parts is what makes the stress test useful.

For time, the largest input matters: 5 · 10^4 numbers. Each is divided by 2 at most 29 times. The C++ solution needs about 0.01 seconds, the Python solution about 0.1 seconds.

> **Note:** For moves that multiply by 2, the odd part is the invariant and the power of 2 is the only thing that moves. Strip the 2s first; most such problems become counting.

**Time complexity:** O(n · log(max a)) per test case, about 30 steps per number.

**Space complexity:** O(n) for the odd parts and powers; O(1) extra is possible by comparing on the fly.

Interesting observations:

- **The odd part is fixed.** A doubling only raises the power of 2. Equal numbers have equal odd parts, so different odd parts mean `-1` at once.
- **The largest number is the target.** Numbers only grow, so nobody meets below the largest, and every power above it costs `n` more moves.
- **Count each gap.** The answer is a sum over all numbers, not a single difference.

Common mistakes:

- Counting 1 move for every number smaller than the largest.
- Testing "divides the largest" instead of "equal odd parts".
- Using "largest power minus smallest power".
- Doubling in a 32-bit `int` toward a target that is never hit, which overflows.

Related problems in this chapter: `odd-sum-split` (parity of a sum decided by counting odd numbers) and `parity-swap-sort` (another invariant: what a move can never change decides the answer).

Interview follow-ups:

- **What if a move may also halve an even number?** Then the power can go down too, and only the odd parts matter: with equal odd parts, choose a target power `F` that minimises the sum of `|F - e_i|`. That is the median of the powers.
- **What if a move triples a number instead?** The same idea with 3 in place of 2: write each number as `y · 3^e` with `y` not divisible by 3. Equal `y` values are needed, and the answer is the sum of the gaps to the largest power of 3.
- **What if we must also print the common final value?** It is the largest number itself, `x · 2^E`, when the answer is not `-1`. No new work is needed: the proof already showed that the target is the largest number.

**Strip the factors of 2: doubling never changes the odd part, so equal odd parts decide YES or -1, and the answer is the sum of the gaps up to the largest power.**
