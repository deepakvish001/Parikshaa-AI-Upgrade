## Problem

**Given the star counts of `n` children, where 1 day gives 1 star to every child except exactly 1, print the fewest days after which all children have the same count, and that final count.**

```
Input:
3
2 5 3

Output:
4 6
```

The children have 2, 5 and 3 stars. After 4 days, with the right child skipped each day, all 3 children have 6 stars. No plan with 3 days or fewer works.

## Understand The Problem

This chapter is about a way of thinking, not about 1 trick. The mathematician George Polya wrote it down as 4 steps: **understand** the problem, make a **plan**, **carry out** the plan in code, and **look back** to check. We will follow the 4 steps in order, and name each one as we reach it. Step 1 is to understand.

Let's say the task again in our own words. Ms. Kavya's class has `n` children. Child `i` has `a_i` stars. Each day she picks 1 child (the prayer leader) and gives 1 star to every other child. She may pick any child on any day, also the same child again. We must find the smallest number of days after which every child has the same number of stars, and say what that number is.

Break the statement into parts:

- **A day changes `n - 1` counts.** Every child except 1 gets exactly 1 star. Nobody loses a star, ever.
- **We choose who is skipped.** The only decision each day is which child is left out.
- **2 numbers come out.** The number of days, and the count that every child has at the end.
- **0 days is allowed.** If all counts are already equal, the answer is `0` days and that count.

Now read the limits. This is the part people skip, and it is where half the bugs live.

- `n` is up to 80000. So we can afford to look at each child a few times, but not to compare every pair of children many times over.
- Each `a_i` is from 1 to 10^9. 1 value fits in a 32-bit `int` (up to 2147483647).
- The total of all counts can reach 80000 · 10^9 = 8·10^13. That does not fit in an `int`. So the total, the days and the final count need a 64-bit type: `long long` in C++, `long` in Java.
- The days can be huge. If 1 child has 1 star and the others have 10^9, we will see that the answer is close to 8·10^13 days. Any plan that plays the days one by one is dead before it starts.

Questions about the output:

- How many lines? **1 line with 2 numbers:** the days and the final count, with 1 space between them.
- Can the final count be bigger than every starting count? Do not assume it cannot. We will meet such a case in step 2, so the final count is a real second answer, not just the old maximum.

> **Note:** Reading the limits is part of understanding, not an extra. Here the limits already tell us 2 things before any idea: the answer needs 64 bits, and we cannot simulate the days.

The shape of the solution, before we know it:

```
read n and the counts -> find a few summary numbers -> print days and final count
```

## Coming Up With The Solution

Step 2 is the plan. Polya's advice: solve small cases by hand, look for the edge cases, write a slow method you trust, and then look for an observation that makes it fast.

**Example 1:** `2 5 3` → `4 6`.

**Why this example?** It is the first sample, small enough to play by hand. Let's play it. The child with the most stars is the one who should not grow, so skip a child with the most stars each day:

```
start:            2 5 3
day 1, skip the 5: 3 5 4
day 2, skip the 5: 4 5 5
day 3, skip a 5:   5 5 6
day 4, skip the 6: 6 6 6
```

4 days, and the final count is 6.

**Example 2:** `3 7` → `4 7`.

**Why this example?** With only 2 children, each day 1 child grows and the other does not. The smaller child must simply catch up: 7 - 3 = 4 days, and the final count is 7, the old maximum. This is the case where "everyone reaches the top" is true. Keep it in mind: it is a trap for later.

**Example 3:** `5 5 1` → `8 9`.

**Why this example?** Only 1 child is behind, by 4 stars. The first guess is "4 days". But to let the third child grow, we must skip one of the 2 others, and the other one grows too. Play it: skip child 1, then child 2, then child 1, and so on:

```
start: 5 5 1
day 1: 5 6 2
day 2: 6 6 3
day 3: 6 7 4
day 4: 7 7 5
day 5: 7 8 6
day 6: 8 8 7
day 7: 8 9 8
day 8: 9 9 9
```

8 days, final count 9. The final count is above every starting count. So the answer is not "the gap to the top".

Now the edge cases. Polya asks us to list them before coding, not after a wrong answer:

- `n = 1`. A day gives stars to nobody. The class is already equal: `0` days.
- All counts already equal: `0` days, and the final count is that value.
- The smallest count appears several times, as in `4 4 9`.
- Only 1 child is behind (Example 3), or only 1 child is ahead.
- Huge counts: `1000000000 1000000000 1000000000 7`. The total is 3000000007, already above 2147483647.

### Brute force

Let's write something we are sure is correct, straight from the rules, with no cleverness.

Suppose that after `k` days every child has `F` stars, and child `i` was skipped `d_i` times. Child `i` got a star on every day it was not skipped, so it got `k - d_i` stars, and

```
a_i + k - d_i = F,  so  d_i = a_i + k - F
```

A plan with these numbers exists exactly when every `d_i` is at least 0 (you cannot be skipped a negative number of times) and the `d_i` add up to `k` (exactly 1 child is skipped per day). The order of the days does not matter.

So the brute force tries `k = 0, 1, 2, ...` and, for each `k`, every final count `F` from `max(a)` to `max(a) + k`. The first pair that passes the 2 checks is the answer.

```
for k = 0, 1, 2, ...:
    for F = max(a) .. max(a) + k:
        d_i = a_i + k - F for every i
        if every d_i >= 0 and sum of d_i == k:
            print k, F and stop
```

This is clearly correct: it checks the exact conditions for a plan, in order of `k`. It is also clearly slow. The answer `k` can be 8·10^13, and each `k` costs `O(n · k)` work. We keep it only as a checker for tiny tests in step 4.

### Optimal

Now the observation. Look again at what 1 day does. Every child except 1 goes up by 1. Ask: what happens to the *differences* between children? If 2 children both get a star, their difference stays the same. If 1 of them is skipped, the skipped child falls behind the other by exactly 1.

So, as far as the differences go, "give 1 star to everyone except child `j`" is the same as "take 1 star away from child `j`". And making everyone equal only depends on the differences.

That turns the problem into an easy one: **each day, take 1 star from 1 child. How many days until all are equal?** Taking stars away can only lower counts. The smallest child can never be lowered usefully, because then everyone else must come down even further. So every child must come down to the smallest count `low`. Child `i` needs `a_i - low` days, and the total is

```
days = (a_1 - low) + (a_2 - low) + ... + (a_n - low) = total - n * low
```

Let's prove it with the `d_i` from the brute force, so that we do not trust a picture. We know `d_i = a_i + k - F ≥ 0` for every `i`. Write `B = F - k`. Then `d_i = a_i - B ≥ 0` means `B ≤ a_i` for every child, so `B ≤ low`. The days are

```
k = d_1 + ... + d_n = total - n * B ≥ total - n * low
```

So no plan is shorter than `total - n * low`. And `B = low` gives a real plan: skip child `i` exactly `a_i - low` times, in any order. Every `d_i ≥ 0` and they add up to `k`. So the smallest number of days is exactly `total - n * low`.

The final count is `F = B + k = low + days`. On Example 1: total 10, `low = 2`, `days = 10 - 3 · 2 = 4`, final `2 + 4 = 6`. On Example 3: total 11, `low = 1`, `days = 11 - 3 = 8`, final `9`. Both match our hand play.

The algorithm is 1 pass: add up the counts and keep the smallest. That is `O(n)`.

> **Note:** The observation came from a question, not from luck: "what does 1 move do to the *differences*?" When a move changes almost everything, look at what it does *not* change, or what it changes in only 1 place.

**Wrong turn 1: aim for the maximum.** Many people see "make all equal by adding" and reason: "nobody can lose stars, so everyone must reach the top count `high`. The children are missing `n · high - total` stars." **But this gives the wrong answer!** On Example 1 it prints `5 5`. Check it: to end at 5, the child with 5 must be skipped on all 5 days. But the child with 3 must also be skipped on 3 of those days, and only 1 child is skipped per day. That needs 8 skips in 5 days: impossible. The top child is not frozen. Each day only 1 child stands still, so the target keeps moving up. Example 2 (2 children) is the only kind of case where this guess happens to work, which is why it feels right.

**Wrong turn 2: play the days.** Another plan is to simulate: each day, skip a child with the most stars and add 1 to the rest, until all are equal. Our hand play of Example 1 did exactly this, and it gives the right answer. But each day costs `O(n)` to find the maximum and to add the stars, and there can be about 8·10^13 days. Even at 10^9 simple steps a second, that is about 200 years of computing for 1 test. The tests include a class with 1 child at 1 star and 79999 children near 10^9, and this program runs out of time.

**Wrong turn 3: everything in `int`.** Each count fits in an `int`, so it is tempting to keep the total in an `int` too. On the third sample the total is 3·10^9 + 7. In Java, `int` addition wraps around silently, and the program prints `-1294967317 -1294967310`. In C++, signed overflow is undefined behaviour: on our machine it also wrapped, but the compiler is allowed to do anything.

**C++.** Use `long long total` and `long long low`. In `total - n * low`, the `n` is an `int`, but `low` is a `long long`, so the product is made in 64 bits. It is still good style to write `(long long)n * low` so that the next reader does not have to check.

**Java.** Use `long total` and `long low`, read with `BufferedReader` and `StringTokenizer`. Write `(long) n * low`. Never use `Scanner` for 80000 numbers: it is many times slower.

**Python.** Integers never overflow, so the only care is fast input: read everything with `sys.stdin.buffer.read().split()`.

**JavaScript.** The answer stays below 2^53 here, so a plain `number` would be exact. Our reference still uses `BigInt`, so that nobody has to argue about it.

## Writing The Solution

Step 3 is to carry out the plan. Write the plan in plain pseudocode first. If the pseudocode is clear, the code is a translation.

```
read n
total = 0, low = the first count
for each count x:
    if x < low: low = x
    total = total + x
days  = total - n * low
final = low + days
print days and final
```

Sanity checks before typing:

- Are `total`, `low`, `days` and the final count 64-bit?
- Does `low` start at a real count (or at a very large value), not at 0? Starting at 0 would make `low = 0` for every input.
- Is `n = 1` handled? Then `total = low`, so `days = 0` with no special case.
- Is the answer printed on 1 line, with 1 space between the 2 numbers?

[[code-tabs]]

The C++ code reads every count into a `long long`, keeps the running total and the smallest count, and builds the answer string once. The Java code does the same with `long` and a `StringBuilder`. The Python code is the same 4 lines of logic. There is no helper function here because the whole idea is 1 loop; in longer problems, give each step of the plan its own small function.

## Testing / Reflection

Step 4 is to look back. Polya's question: "can you check the result?" We check in 3 ways: the samples, the edge cases from step 2, and a stress test against the brute force.

First, let's watch the code run on a small class: `5` children with `6 4 9 4 7` stars.

[[visual:stars-dry-run]]

Child 1 brings 6 stars: the total is 6 and the smallest so far is 6. Child 2 has 4: the total is 10 and the smallest becomes 4. Child 3 adds 9: total 19. Child 4 has 4 again: the smallest stays 4 (the test is `<`, and an equal count changes nothing), total 23. Child 5 adds 7: total 30. Then `days = 30 - 5 · 4 = 10` and the final count is `4 + 10 = 14`.

The edge cases from step 2, by hand:

- `1` child with `7` stars: total 7, `low = 7`, days `7 - 7 = 0`, final 7. Correct.
- `4 4 9`: total 17, `low = 4`, days `17 - 12 = 5`, final 9. Only child 3 is ever skipped, 5 times, while the 2 others climb from 4 to 9.
- The huge sample: total 3000000007, `low = 7`, days `3000000007 - 28 = 2999999979`, final `2999999986`.

Now the stress test. It is the most useful habit in this chapter. Generate many tiny random tests, run the brute force and the fast solution on each, and stop at the first difference:

```
for i in $(seq 1 500); do
  echo "$i 6 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The tests are tiny (at most 9 children, counts up to 12) so the slow brute force finishes, and so that a failing test is small enough to play by hand. Our solution passed 500 of them. When we tried the "aim for the maximum" version in the same loop, it failed on the very first seed.

> **Note:** A stress test only proves something if the brute force is truly independent. Ours never uses the formula: it checks the definition of a plan (`d_i ≥ 0`, sum equals `k`) for every `k` in order. If both programs shared the same wrong idea, they would agree and the stress test would stay silent.

**Time complexity:** O(n). 1 pass over the counts.

**Space complexity:** O(1) besides the input. We keep 2 numbers, not the whole list.

Interesting observations:

- **Look at differences, not values.** A move that adds to `n - 1` children is a move that subtracts from 1 child, seen from the inside.
- **A lower bound plus a matching plan is a proof.** We showed no plan beats `total - n · low`, and then gave a plan that reaches it.
- **The final count is not the old maximum.** In `5 5 1` it is 9, above every starting count.

How we tested it:

- The brute force checked every small test.
- Tests with counts near 10^9 and `n` up to 80000 catch an `int` total.
- Tests where 1 child has 1 star and the others are near 10^9 make the answer near 8·10^13 and stop any simulation.
- Tests where the smallest count appears many times check that `low` is found correctly.

Common mistakes:

- Aiming for the maximum: `n · high - total`.
- Keeping the total or the days in `int`.
- Starting `low` at 0 instead of the first count.
- Simulating the days, even with a clever choice of whom to skip.

Related problems in this chapter: `handshake-count` (count with a formula instead of listing every pair) and `chocolate-break-count` (1 move always changes the count of pieces by exactly 1).

Interview follow-ups:

- **What if a day instead takes 1 star away from exactly 1 child?** That is the problem we turned this one into. The days are the same, `total - n * low`, and the final count is `low` itself.
- **What if the counts can reach 10^18?** Then the total can reach 8·10^22, past the 64-bit range. Use `__int128` in C++ or `BigInteger` in Java for the total; Python needs no change.
- **What if a day may also give stars to everyone (nobody skipped)?** That day changes no difference, so it never helps. The answer stays the same.
- **What if we must print the plan?** Skip child `i` exactly `a_i - low` times, in any order. That is `days` lines, so only for small answers.

**Revision card:** adding 1 to all but 1 element is subtracting 1 from that element, as far as differences go. Everyone comes down to the minimum: days = total − n · min, final = min + days. Keep the total in 64 bits.

**When a move touches almost everything, look at what it changes relative to the rest: here, 1 star taken from 1 child.**
