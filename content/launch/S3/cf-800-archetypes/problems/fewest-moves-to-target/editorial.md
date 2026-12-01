## Problem

**For each test, print the fewest button presses that turn the score `a` into the score `b`, where UP adds any positive odd number you choose and DOWN subtracts exactly 2.**

```
Input:
5
3 3
2 7
10 14
9 3
0 -8

Output:
0
1
2
3
4
```

From 3 to 3 nothing is needed. From 2 to 7, 1 press of UP with the number 5 is enough. From 10 to 14 the gap is 4, which is even, so 1 odd jump cannot do it, but 2 can (for example `+1` and `+3`). From 9 to 3 the score must go down by 6, and only DOWN goes down, 2 at a time: 3 presses. From 0 to -8 it is 4 presses of DOWN.

## Understand The Problem

Meera runs a game stall at a village fair, and the score board has 2 buttons. UP lets her type any positive odd number (1, 3, 5, 7, and so on) and adds it to the score. DOWN always subtracts exactly 2. The score may go below zero. She wants the board to show `b`, and she wants to press as few times as possible.

Let's read every rule carefully, because each one matters.

- **"any positive odd number".** UP can add 1, or 3, or 999999999. It can never add 0 or an even number. So 1 press of UP always changes the score by an odd amount, and always upwards.
- **"exactly 2".** DOWN is not "any even number". It is always 2. Going down by 100 takes 50 presses of DOWN. This is the rule that makes the problem different from what you may expect.
- **`-2·10^9 ≤ a, b ≤ 2·10^9`.** Each value fits in a 32-bit `int` (the largest `int` is 2147483647). But the gap `b − a` can be as big as `4·10^9` or as small as `−4·10^9`. That does not fit in an `int`.
- **"`t` tests".** Up to `10^4` lines. Each test is 1 line with 2 numbers, and the answer is 1 number per line.

Questions about the input and output:

- What is the input of 1 test? 2 integers `a` and `b`.
- What is the output? 1 integer: the smallest number of presses. Can it be impossible? No. We will see that every target can be reached.
- How big can the answer be? Going down by about `4·10^9` takes about `2·10^9` presses. That still fits in an `int`, but only just, and computing it needs the gap, which does not.

> **Note:** Before any code, write down what 1 press does to the number you care about. Here that number is the gap `d = b − a`. UP makes `d` smaller by an odd amount. DOWN makes `d` bigger by exactly 2. The whole problem is about these 2 facts.

## Coming Up With The Solution

### The first question to ask

This is a **parity** problem. The first question for any parity problem is: **"What does each move do to odd and even?"**

- UP adds an odd number. Adding an odd number flips the parity: an even score becomes odd, an odd score becomes even.
- DOWN subtracts 2. Subtracting 2 never changes the parity.

So the parity of the score changes exactly as many times as we press UP. The score must end at `b`. If `a` and `b` have the same parity (the gap `d = b − a` is even), we press UP an even number of times: 0, 2, 4, and so on. If the gap is odd, we press UP an odd number of times: 1, 3, 5, and so on.

That is the first half of the proof. The second half is about size.

### Small cases by hand

Let's fix `a = 0` and try small targets `b`. We look for the fewest presses by hand.

- `b = 0`: 0 presses.
- `b = 1`: UP with 1. 1 press.
- `b = 2`: the gap is even, so we need 0 or 2 UPs. 0 UPs can only go down. So 2 UPs: `+1`, `+1`. 2 presses.
- `b = 3`: UP with 3. 1 press.
- `b = 4`: `+1`, `+3`. 2 presses.
- `b = -2`: DOWN. 1 press.
- `b = -4`: DOWN, DOWN. 2 presses.
- `b = -1`: the gap is odd, so we need at least 1 UP. `+1` gives 1, then DOWN gives -1. 2 presses.
- `b = -3`: `+1`, then DOWN 2 times: 1, -1, -3. 3 presses.
- `b = -5`: `+1`, then DOWN 3 times. 4 presses.

**Example A:** `a = 0`, `b = -3` → 3.

**Why this example?** It is the case most people get wrong. The score must go down by 3, but DOWN only moves by 2. 2 presses of DOWN give -4, 1 too far, and there is no way to come back up by exactly 1 with a single press... except UP with 1. So the honest answer is 3, not 2.

**Example B:** `a = 10`, `b = 14` → 2.

**Why this example?** Going up is easy, but an even gap cannot be closed by 1 odd jump. This shows that "up" is not always 1 press.

**Example C:** `a = 2000000000`, `b = -2000000000` → 2000000000.

**Why this example?** It is the largest gap. `b − a = −4000000000` does not fit in an `int`, so this example decides whether your program even computes the gap correctly. Each of the 2 numbers fits; their difference does not.

### The guess

From the table we guess, with `d = b − a`:

- `d = 0`: 0.
- `d > 0` and odd: 1.
- `d > 0` and even: 2.
- `d < 0` and even: `|d| / 2`.
- `d < 0` and odd: `1 + (|d| + 1) / 2`.

Check the guess on the table. `b = -3`: `d = −3`, `1 + 4 / 2 = 3`. Yes. `b = -1`: `1 + 2 / 2 = 2`. Yes. `b = -4`: `4 / 2 = 2`. Yes.

A table is not a proof. The chapter's main warning is exactly this: a pattern that fits 10 small cases can still be false. So let's prove it.

### The proof

Say we press UP `k` times and DOWN `m` times. The UP presses add odd numbers `u_1, ..., u_k`, and their sum is `S`. The order of presses does not matter for the final score, so:

`b = a + S − 2m`, which means `d = S − 2m`.

Now 3 facts about `S`:

1. `S` has the same parity as `k`, because it is a sum of `k` odd numbers.
2. `S ≥ k`, because each odd number is at least 1.
3. `S = 0` when `k = 0`.

From fact 1 and `d = S − 2m`, the parity of `d` equals the parity of `k`. Now each case.

**Case `d > 0`.** Then `S = d + 2m > 0`, so `k ≥ 1`. If `d` is odd, `k` is odd, so `k ≥ 1`, and the total `k + m ≥ 1`. We reach it with 1 UP of `d`. If `d` is even, `k` is even and at least 1, so `k ≥ 2`, and the total is at least 2. We reach it with UP 1 and UP `d − 1` (both odd, both positive, since `d ≥ 2`).

**Case `d < 0`.** Write `g = |d| = −d`. Then `2m = S − d = S + g`, so `m = (S + g) / 2 ≥ (k + g) / 2` by fact 2. The total is

`k + m ≥ k + (k + g) / 2`.

This grows with `k`, so we want the smallest allowed `k`. If `g` is even, `k` is even, and `k = 0` is allowed: the total is at least `g / 2`, and `g / 2` presses of DOWN reach it. If `g` is odd, `k` is odd, so `k ≥ 1`: the total is at least `1 + (1 + g) / 2`. We reach it with UP 1 and then `(g + 1) / 2` presses of DOWN: the score goes up by 1 and down by `g + 1`, which is down by `g` in total.

**Case `d = 0`.** 0 presses, and nothing is smaller.

In every case the lower bound is reached, so the formula is exactly the minimum. It also shows that every target can be reached, so the answer always exists.

> **Note:** A proof of a "fewest moves" answer has 2 halves: a lower bound ("you cannot do it in fewer") and a construction ("here is a way with exactly that many"). If you only have the construction, you have an upper bound, not the answer.

### Brute force

For small numbers we can let the computer search. Each score is a node. From a score `v` we can go to `v − 2`, or to `v + 1`, `v + 3`, `v + 5`, and so on. A breadth-first search from `a` finds the fewest presses to `b`. To keep it finite, we only allow scores in a window a little wider than `[min(a, b), max(a, b)]`.

```
dist[a] = 0; queue = [a]
while queue not empty:
    v = pop front
    if v == b: return dist[v]
    for w in [v - 2] + [v + 1, v + 3, ... up to the window end]:
        if w is in the window and has no dist yet:
            dist[w] = dist[v] + 1; push w
```

It is slow: a window of width `W` has `W` nodes with up to `W / 2` edges each. With the gap up to `4·10^9`, it is hopeless. But on small tests it checks our formula against a plain search, and that is how we test the formula.

### Optimal

The proof gives the program directly. Compute `d = b − a` in a 64-bit integer, then pick the case.

```
d = b - a                      (64-bit)
if d == 0:            answer 0
else if d > 0:        answer 1 if d is odd else 2
else if d is even:    answer -d / 2
else:                 answer 1 + (-d + 1) / 2
```

Let's check it on sample 1. `3 3`: `d = 0`, answer 0. `2 7`: `d = 5`, positive and odd, answer 1. `10 14`: `d = 4`, positive and even, answer 2. `9 3`: `d = −6`, even, answer 3. `0 -8`: `d = −8`, answer 4. All match.

Sample 2 has the 2 extreme tests. `-2000000000 2000000000`: the gap is `4000000000`, positive and even, so the answer is 2, for example UP 1 and then UP 3999999999. `2000000000 -2000000000`: the gap is `−4000000000`, even, so the answer is `4000000000 / 2 = 2000000000` presses of DOWN. Both answers come from the same 4 lines as the small tests; only the type of `d` must be big enough.

### A wrong turn: the pattern that fits the samples

Look at the samples again. Every case that goes down has an even gap: −6, −8, and in sample 2, −4000000000. A tempting shortcut is: "going down, the answer is `|d| / 2` rounded up". With rounding up, `−6` gives 3 and `−8` gives 4. It matches all samples.

**But this gives the wrong answer!** Take `a = 4`, `b = 1`. The gap is −3, and "half, rounded up" says 2. Try to do it in 2 presses. 2 DOWNs give 0, not 1. 1 UP and 1 DOWN give `4 + u − 2`, and that equals 1 only for `u = −1`, which is not a positive odd number. 2 UPs only go up. No way works, and the proof said so: an odd gap needs an odd number of UPs, at least 1, and then DOWN must also cancel that UP. The right answer is 3. Our wrong solution `wrong-half-up.py` does exactly this. It passes both samples and fails on the hidden tests with odd downward gaps.

The lesson of the chapter: the samples here were not chosen to trick you. They simply did not contain an odd downward gap. A pattern that fits them is a guess. The proof is what tells you the odd case needs 1 more press.

### Another wrong turn: "DOWN takes any even number"

If you have seen a similar puzzle before, you may remember a version where the second button subtracts any even number. In that version, going down is always 1 or 2 presses. Our wrong solution `wrong-any-even.cpp` uses that memory. On sample 1 it prints 1 for `9 3`, where the answer is 3. Read the statement you have, not the one you remember.

### The third trap: the size of the gap

In Java, if you read `a` and `b` into `int` and compute `int d = b − a`, then for `a = 2000000000` and `b = −2000000000` the true gap `−4000000000` wraps around to `294967296`. The program then thinks the score must go up by an even amount and prints 2 instead of 2000000000. Our `wrong-int-gap.java` fails sample 2 this way. In C++ the same code is even worse: signed overflow is undefined behaviour.

- **C++:** read into `long long a, b` and compute `long long d = b − a`.
- **Java:** use `long`, and parse with `Long.parseLong` or a reader that handles the minus sign.
- **JavaScript:** the gap is at most `4·10^9`, far below `2^53`, so plain numbers are exact.
- **Python:** integers never overflow.

> **Note:** "Each value fits in an `int`" never means "every difference fits". With values from `−2·10^9` to `2·10^9`, a single subtraction already needs 33 bits.

One more C++ and Java detail: the sign of `%` on negative numbers. In both languages `−3 % 2` is `−1`, not 1. So "is `d` odd?" must be written as `d % 2 != 0`, never `d % 2 == 1`. In Python `−3 % 2` is 1, so both forms work there, but the habit of `!= 0` is safer.

## Writing The Solution

Checks before typing:

- Is the gap computed in 64 bits?
- Is "odd" tested with `!= 0`, so it works for negative numbers?
- Does `d = 0` print 0?
- Is the output built in 1 buffer and printed once?

[[code-tabs]]

The C++ and Java code read `a` and `b` as 64-bit values, compute the gap and choose 1 of the 4 cases. The Java reader handles the minus sign itself. The Python code reads all tokens at once and keeps the answers in a list, which it joins at the end.

## Testing / Reflection

Let's watch the code on sample 1.

[[visual:score-gap-dry-run]]

For `3 3` the gap is 0, and the answer is 0. For `2 7` the gap is 5: 1 odd jump. For `10 14` the gap is 4: 2 jumps. For `9 3` the gap is −6, even, so 3 drops. For `0 -8` the gap is −8: 4 drops.

How we tested it:

- The breadth-first search brute agrees with the formula on every pair `a`, `b` from −20 to 20, and on many random tests with odd downward gaps.
- Hand checks: `4 3` (gap −1) gives 2, `4 1` (gap −3) gives 3, `-7 7` (gap 14) gives 2, `7 -7` (gap −14) gives 7.
- Tests with `a` near `2·10^9` and `b` near `−2·10^9` catch an `int` gap.

The stress loop we ran, comparing the formula with the search:

```
for i in $(seq 1 200); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

All 200 inputs agreed. The same loop with the half-rounded-up guess stops on the first or second seed, because random small tests contain odd downward gaps all the time.

**Time complexity:** O(1) per test, so O(t) for the input.

**Space complexity:** O(t) for the output buffer, O(1) besides that.

Interesting observations:

- **Parity first, size second.** The parity of the gap fixed whether the number of UPs is odd or even. Then the size of the gap decided how many DOWNs.
- **Going up is cheap, going down is expensive.** Up is never more than 2 presses, because UP can add any odd amount. Down costs about half the gap, because DOWN is fixed.
- **The odd downward case costs exactly 1 extra press.** It is "1 UP of 1, then drops", and the proof shows nothing cheaper exists.

Common mistakes:

- Rounding `|d| / 2` up for an odd downward gap.
- Remembering a different puzzle where DOWN takes any even number.
- Computing `b − a` in an `int`.
- Testing odd with `d % 2 == 1` in C++ or Java, which is false for negative odd `d`.

Related problems in this chapter: `odd-sum-split` (another answer decided by parity) and `parity-swap-sort` (a parity rule that limits which moves are possible).

Interview follow-ups:

- **What if DOWN subtracts exactly `k` instead of 2?** Then the parity argument changes into a remainder argument modulo `k`, and the answer for going down is about `|d| / k` plus a small fix. Work out the small cases for `k = 3` by hand before you guess.
- **What if UP also had a limit, say at most 9?** Then going up costs about `d / 9` presses, and the parity rule still decides the last 1 or 2 presses.
- **What if we must print the presses, not just count them?** The proof already gives them: 1 UP of `d`; or UP 1 and UP `d − 1`; or `g / 2` DOWNs; or UP 1 and `(g + 1) / 2` DOWNs.

**Revision card:** `d = b − a` in 64 bits. `d = 0`: 0. `d > 0`: 1 if odd, else 2. `d < 0`: `|d| / 2` if even, `1 + (|d| + 1) / 2` if odd. Proof: UPs flip parity, so their count has the parity of `d`; `S ≥ k` gives the lower bound.

**A pattern that fits the samples is a guess; the parity proof is what found the extra press for an odd gap going down.**
