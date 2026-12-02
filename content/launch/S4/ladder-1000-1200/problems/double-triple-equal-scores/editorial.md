## Problem

**Given `n` scores `x[1..n]`, each can be multiplied by 2 or by 3 any number of times (each multiplication is 1 booster). Print the fewest boosters that make all scores equal, or -1 if that can never happen.**

```
Input:
4
6 2 9 4

Output:
9
```

All 4 scores can become 36: `6 · 2 · 3`, `2 · 2 · 3 · 3`, `9 · 2 · 2` and `4 · 3 · 3`. That uses 2 + 3 + 2 + 2 = 9 boosters, and no common score is cheaper.

## Understand The Problem

The statement talks about a game, but underneath it is a question about multiplication. Let's pin down what a booster does and what "the same score" means.

A 2x booster turns a score `s` into `2s`. A 3x booster turns it into `3s`. A player can use many boosters, so after some boosters the score is `s · 2^p · 3^q`, where `p` is the number of 2x boosters and `q` the number of 3x boosters. The order does not matter: `s · 2 · 3` and `s · 3 · 2` are both `6s`. **So a player's choices are just 2 counts, `p` and `q`, and the cost is `p + q`.**

The goal is a common score `T` such that every player can reach `T`. The scores only grow, so `T` is at least the largest score, and every `x[i]` must divide `T`.

Details that decide the output:

- **The common score is not given.** We must choose it, and we want the choice that costs the fewest boosters in total.
- **It may be that no common score exists.** Then we print -1.
- **The common score itself is never printed.** Only the number of boosters is. That is a hint: we may not need to compute the score at all.
- **1 player, or equal scores, cost 0.**

The shape of the solution, before we know it:

```
read x -> decide if a common score exists -> if not, print -1 -> else count the cheapest boosters
```

### Questions about the input

- How many players? **From 1 to 10^5.**
- How big is a score? **From 1 to 10^9.** A score is never 0, so we never divide by 0, and a loop "divide by 2 while even" always stops.
- How many 2s can a score hold? **At most 29**, since 2^30 is more than 10^9. How many 3s? **At most 18**, since 3^19 is more than 10^9.

### Questions about the output

- How big can the answer get? **Each player needs at most about 29 + 18 = 47 boosters**, so the total is at most about 4.7 · 10^6. That fits in an `int`, but we keep a 64-bit total anyway, because it costs nothing.
- How big can the common score get? **Huge.** For `536870912 = 2^29` and `387420489 = 3^18`, the cheapest common score is `2^29 · 3^18`, about 2 · 10^17. That does not fit in 32 bits. We will make sure we never need it.

> **Note:** When a statement says "print the number of steps" and not "print the result", ask whether the result itself can be huge. Often the intended solution counts the steps without ever building the result, and the result is the place where overflow hides.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement never names a tool. The clues: **"multiply by 2 or by 3" and "the same number in the end"**. Multiplication by fixed small numbers changes only some prime factors. That points to the S4 chapter on number theory basics: write numbers by their prime factors, and look at what stays the same.

Let's work out examples first.

**Example 1:** `6 2 9 4` → 9.

**Why this example?** The cheapest common score, 36, is larger than every score, and it is not the largest score 9. Every player needs both kinds of boosters or 1 kind several times. It kills the idea "everyone grows to the largest score".

**Example 2:** `5 10 15` → 4.

**Why this example?** The scores share a factor 5 that no booster can make or remove. The common score is 30, again made from the largest power of 2 (in 10) and the largest power of 3 (in 15).

**Example 3:** `4 6 7` → -1.

**Why this example?** 7 has a factor that no booster can create for 4 or 6. It is the "impossible" case, and a solution that only counts boosters prints a number here.

Let's start from index 0 on Example 1 and write every score as a product of primes:

- `6 = 2 · 3`
- `2 = 2`
- `9 = 3 · 3`
- `4 = 2 · 2`

A booster only adds a 2 or a 3 to such a product. So after boosters, a player's score is its old product with extra 2s and extra 3s. For all 4 to become equal, the final products must have the same number of 2s and the same number of 3s, and the same everything else.

What is "everything else"? It is what is left after removing every 2 and every 3. Let's call it the **core**. For 6, 2, 9 and 4 the cores are all 1. For 5, 10 and 15 the cores are all 5. For 4, 6 and 7 the cores are 1, 1 and 7.

Observations:

- **A booster never changes the core.** Multiplying by 2 or 3 only changes the counts of 2s and 3s.
- **So if 2 players have different cores, they can never meet.** The answer is -1 as soon as 1 core differs from the first.
- **If all cores are equal, write each score as `core · 2^a · 3^b`.** A player with `a` twos can reach any count of twos that is `≥ a`, and the same for threes.
- **The common score must have at least the largest `a` and at least the largest `b`.** Call them `A` and `B`. The cheapest choice is exactly `core · 2^A · 3^B`: any more 2s or 3s would cost every player extra boosters.
- **Player `i` then needs `(A - a[i]) + (B - b[i])` boosters.**

Let's check Example 1. The pairs `(a, b)` are `(1, 1)`, `(1, 0)`, `(0, 2)` and `(2, 0)`. So `A = 2` and `B = 2`. The costs are `(2 - 1) + (2 - 1) = 2`, `(2 - 1) + (2 - 0) = 3`, `(2 - 0) + (2 - 2) = 2` and `(2 - 2) + (2 - 0) = 2`. Total 9, and the common score is `1 · 2^2 · 3^2 = 36`. It matches.

### Brute force

Without the core idea, we can still search. Every common score must be a score that player 1 can reach, so it has the form `x[1] · 2^p · 3^q`. For each such candidate, check every player: does `x[i]` divide it, and is the quotient made of 2s and 3s only? If yes, the number of those 2s and 3s is that player's cost.

```
best = none
for p = 0 to 40:
    for q = 0 to 40:
        target = x[1] * 2^p * 3^q
        total = 0
        for each score v:
            if target % v != 0: this target fails
            q2 = target / v; count and remove its 2s and 3s
            if what is left is not 1: this target fails
            total = total + count
        if the target did not fail: best = min(best, total)
print best, or -1 if no target worked
```

This is correct because the true answer's common score is among the candidates (with `p ≤ 29` and `q ≤ 18`), and every candidate is checked exactly. But it is slow and clumsy: 41 · 41 = 1681 candidates, each checked against all `n` players, so about `1681 · 10^5`, close to 1.7 · 10^8 divisions plus the inner loops, and the targets are numbers up to about 10^9 · 2^40 · 3^40, which need big integers. In C++ or Java they overflow at once. This is our `brute.py` for small tests, where Python's big integers make it safe.

### Optimal

The core idea turns the search into 1 pass.

For each score, divide by 2 while it is even, counting `a`. Then divide by 3 while it is divisible by 3, counting `b`. What is left is the core. Compare each core with the first one. If any differs, print -1. Otherwise track the largest `a` and the largest `b`, and add up `(A - a[i]) + (B - b[i])`.

Let's walk Example 2, `5 10 15`:

- 5: odd, not divisible by 3. `a = 0`, `b = 0`, core 5.
- 10: `10 / 2 = 5`, so `a = 1`; 5 is not divisible by 3, `b = 0`. Core 5, the same.
- 15: odd, `a = 0`; `15 / 3 = 5`, `b = 1`. Core 5, the same.

`A = 1`, `B = 1`. Costs: 5 needs `1 + 1 = 2`, 10 needs `0 + 1 = 1`, 15 needs `1 + 0 = 1`. Total 4. The common score would be `5 · 2 · 3 = 30`, and we never computed it.

And Example 3, `4 6 7`: 4 gives core 1, 6 gives core 1, 7 gives core 7. Different, so we print -1.

**Why is it correct?** A booster multiplies by 2 or 3, so it keeps the core, the part of the number with no factor 2 or 3. So equal final scores need equal cores: if 2 cores differ, -1 is right. If all cores are equal, a reachable common score is `core · 2^P · 3^Q` with `P ≥ a[i]` and `Q ≥ b[i]` for every `i`, so `P ≥ A` and `Q ≥ B`. Its total cost is the sum of `(P - a[i]) + (Q - b[i])`, which grows with `P` and `Q`, so the smallest choice `P = A`, `Q = B` is the cheapest. Our sum is exactly that cost.

Now the tempting wrong turns.

The first is "the common score is the largest score". It is a natural guess: scores only grow, so let everyone grow to the leader. On Example 2 it even looks close: the largest is 15. But 10 cannot become 15, because `15 / 10` is not a whole number. **But this gives the wrong answer!** The guess prints -1 for `5 10 15` and for `6 2 9 4`, although both have answers. Even `2 3` breaks it: neither can become the other, yet both become 6. The lesson: the target is the smallest number that **every** score divides and reaches with 2s and 3s only, and it can be larger than all of them.

The second wrong turn is to build the target. After finding the core, `A` and `B`, a learner computes `target = core · 2^A · 3^B` in an `int`, then for each score counts the 2s and 3s in `target / x[i]`. The idea is right. But with `2^29` and `3^18` in the input, the target is about 2 · 10^17, and a 32-bit `int` wraps around long before that. The counts then come from a wrong number. Even `long long` is only just enough here (the target stays under about 10^18, because `core · 2^A ≤ 10^9` and `core · 3^B ≤ 10^9`), and one small change to the problem, like a 5x booster, would break it. Counting `A - a[i]` never multiplies at all.

> **Note:** A value you only need to compare or count with should not be built if it can be huge. `A - a[i]` gives the number of extra 2s directly. Building `2^A` first and dividing later is the same information with an overflow risk on top.

The third wrong turn is to forget the -1 case. The counting part works, so on all-yes tests the program passes, and it prints 5 for `4 6 7`. A problem that allows -1 always needs a test where -1 is the answer; check it on yours before submitting.

**C++: strip 2s and 3s, compare cores, add the gaps.**

```cpp
vector<int> two(n), three(n);
long long core = 0;
for (int i = 0; i < n; i++) {
    long long v = x[i];
    int a = 0, b = 0;
    while (v % 2 == 0) { v /= 2; a++; }
    while (v % 3 == 0) { v /= 3; b++; }
    two[i] = a;
    three[i] = b;
    if (i == 0) {
        core = v;
    } else if (v != core) {
        cout << -1 << "\n";
        return 0;
    }
}
int big2 = *max_element(two.begin(), two.end());
int big3 = *max_element(three.begin(), three.end());
long long runs = 0;
for (int i = 0; i < n; i++) runs += (big2 - two[i]) + (big3 - three[i]);
cout << runs << "\n";
```

**Java: the same.**

```java
int[] two = new int[n], three = new int[n];
long core = 0;
for (int i = 0; i < n; i++) {
    long v = x[i];
    int a = 0, b = 0;
    while (v % 2 == 0) { v /= 2; a++; }
    while (v % 3 == 0) { v /= 3; b++; }
    two[i] = a;
    three[i] = b;
    if (i == 0) {
        core = v;
    } else if (v != core) {
        System.out.println(-1);
        return;
    }
}
```

The rest of the Java program finds `big2` and `big3` with `Math.max` and adds the gaps into a `long`. The cores are compared as primitive `long` values with `!=`. If you stored them in a `List<Long>`, `!=` would compare object references, and 2 equal cores above 127 could look different: the `Integer ==` trap from this stage.

## Writing The Solution

Sanity checks first:

- Do the loops divide out every 2 first and then every 3, and stop because a score is never 0?
- Is every core compared with the first core, and does a difference print -1 at once?
- Are `A` and `B` the largest counts, not the counts of the largest score?
- Is the answer a sum of gaps, with no `2^A` or `3^B` built anywhere?
- Does `n = 1` print 0?

[[code-tabs]]

All 5 programs strip each score, check the cores, and sum `(A - a) + (B - b)`. Python and C++ return early on a different core. C and JavaScript finish reading first and then decide. The totals fit easily in every language's number type. Java reads with the `In` reader, which keeps 10^5 numbers fast.

## Testing / Reflection

Let's run the code on Example 1 and watch each score shrink to its core and then pay its gaps.

[[visual:booster-dry-run]]

Every score of `6 2 9 4` strips down to the core 1. The largest count of 2s is 2 (in 4) and the largest count of 3s is 2 (in 9). Then the gaps add up to 9.

**Time complexity:** O(n · log x). Each score is divided at most 29 times by 2 and 18 times by 3, so about 47 steps per score, about 4.7 · 10^6 steps at most in total.

**Space complexity:** O(n) for the 2 count arrays. They can be dropped by keeping only running maxima and sums of `a` and `b`: the answer is `n · A - sum(a) + n · B - sum(b)`.

Interesting observations:

- **An operation that multiplies by fixed primes keeps everything else.** The core is the invariant, and comparing invariants decides "possible or not".
- **The cheapest target uses the largest exponent of each prime.** It is the same idea as an lcm: for every prime, take the highest power.
- **The largest score is often not the target.** `2 3` is the smallest proof.
- **Count the steps, never build the huge result.**

How we tested it:

- The brute force, trying every target `x[1] · 2^p · 3^q`, checked every small test.
- Tests like `2 3` and `12 18 8` catch "the target is the largest score".
- Tests with `2^29` and `3^18` make the common score about 2 · 10^17, which catches a 32-bit target.
- Tests where 1 odd core sits at the first place, the last place or a random place catch a missing -1 check, or a check that only compares neighbours badly.
- Tests with all scores equal, and with `n = 1`, check the answer 0.
- Large random scores almost always have different cores, so -1 is common there.

Common mistakes:

- **Assuming the target is the largest score.** It must be built from the largest exponents.
- **Building the target.** It overflows `int` at once and `long long` for a small change of the problem: the overflow mistake from this stage's list of 10.
- **Forgetting -1.** Different cores make the answer impossible.
- **Comparing boxed `Integer` or `Long` cores with `==` in Java,** the `Integer ==` mistake from this stage's list. Use primitive types, or `.equals`.
- **Dividing by 3 first and by 2 second** is fine, but forgetting one of them is not: a core that still has a 2 or a 3 in it breaks the comparison.

This problem uses the factor-stripping loop from the S4 chapter on number theory basics, the same loop that finds the smallest prime factor, stopped after the primes 2 and 3.

Related problems in this ladder: `and-beats-xor-pairs` (where the highest bit is the invariant that decides a pair) and `same-parity-coach-split` (where parity alone decides if an answer exists).

Interview follow-ups:

- **What if a 5x booster also existed?** Strip 2s, 3s and 5s; the core and the gap sums work the same way with 3 exponents.
- **What if boosters had different prices?** The cheapest target is still `core · 2^A · 3^B`, since any more 2s or 3s cost every player more. Multiply each gap by its price.
- **What if you could also halve a score (when it is even)?** Then a player can move its count of 2s up or down, and the best common count of 2s is the **median** of the `a[i]`, not the maximum.
- **What if you had to print the common score modulo 10^9 + 7?** Compute `core · 2^A · 3^B` with fast power under the modulus. The real value is never needed.
- **What if the scores came as a stream?** Keep the first core, the running maxima and the running sums of `a` and `b`. The answer is `n · A - sum(a) + n · B - sum(b)`.

**Revision card:** strip each score to `core · 2^a · 3^b`; all cores equal, else -1; answer = sum of `(A - a) + (B - b)` with `A`, `B` the largest counts; never build the target.

**When an operation can only multiply by a few fixed primes, everything else in the number is frozen: compare the frozen parts, then count the missing primes.**
