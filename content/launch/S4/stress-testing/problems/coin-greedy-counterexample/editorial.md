## Problem

**Given token values `1 = c[1] < c[2] < ... < c[m]`, find the smallest amount `x` for which the rule "take the largest token that fits, repeat" uses more tokens than the fewest possible. Print -1 if the rule is always best.**

```
Input:
4
1 4 5 20

Output:
8
```

For the amounts 1 to 7 the rule is as good as anything else. At 8 it takes 5 first, then has 3 left and must use 1 + 1 + 1: 4 tokens. But 4 + 4 pays 8 with 2 tokens. So 8 is the first amount where the rule loses.

## Understand The Problem

This problem is the opposite of the one most of us met first. In the S1 problem with Indian coins, we were told that "largest first" is always right and we only had to run it. Here we do not trust the rule. We have to **find the first place where it breaks**, or prove that it never does.

So for each amount `x` there are 2 numbers:

- **`greedy[x]`**: how many tokens the cashier's rule uses. This is fixed by the rule, there is no choice in it.
- **`best[x]`**: the fewest tokens that can pay `x` at all, using any mix of values.

The rule is never better than the best, so `greedy[x] ≥ best[x]` always. We want the **smallest `x` with `greedy[x] > best[x]`**.

The shape of the solution, before we know it:

```
for x = 1, 2, 3, ...: compute greedy[x] and best[x] -> the first x where they differ is the answer
if no x up to SOME LIMIT differs -> print -1
```

The words "some limit" are the whole problem. Amounts go on forever. A program cannot check all of them, so it must stop somewhere, and printing -1 is only correct if no failing amount exists beyond that point.

> **Note:** Whenever a task says "print -1 if it never happens" over an infinite range, the first question is: why can we stop? Either the problem gives a bound, or we must find one and be able to defend it.

### Questions about the input

- How many values? **From 1 to 10.**
- Is 1 always there? **Yes,** `c[1] = 1`. So every amount can be paid, and the rule never gets stuck.
- How large? **Up to 1000,** in strictly increasing order.

### Questions about the output

- Is there always an answer? **No.** For many sets, like the Indian coins, the rule is always best, and we print -1.
- Can several amounts be printed? **No.** Only the smallest failing amount.
- With 1 or 2 values? With only `1` and `c[2]`, the rule is always best: any amount is `q · c[2] + r` with `r < c[2]`, and using fewer `c[2]` tokens only replaces each one with `c[2]` ones. So the answer is -1.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** tokens `1 4 5 20` → `8`.

**Why this example?** The failure is 2 copies of a middle token, `4 + 4`, beaten by the rule's choice of 5. It is the classic picture of greedy going wrong: one big step that leaves an awkward remainder.

**Example 2:** tokens `1 2 5 10 20 50` → `-1`.

**Why this example?** It is the "no answer" case. The rule is always best for these values, so any program that prints a number here has a bug. It also tells us that our search must stop and print -1 at some point.

**Example 3:** tokens `1 3 4` → `6`.

**Why this example?** Here the largest token is 4, but the first failure is 6: the rule gives `4 + 1 + 1`, 3 tokens, while `3 + 3` needs 2. **The answer is larger than every token.** Keep this one in mind; it is the test that the samples do not contain.

Let's run Example 1 from amount 1 and fill both numbers by hand:

- `x = 1`: rule `1`, 1 token. Best 1.
- `x = 2`: `1 + 1`, 2. Best 2.
- `x = 3`: `1 + 1 + 1`, 3. Best 3.
- `x = 4`: `4`, 1. Best 1.
- `x = 5`: `5`, 1. Best 1.
- `x = 6`: `5 + 1`, 2. Best 2.
- `x = 7`: `5 + 1 + 1`, 3. Best 3 (`4 + 1 + 1 + 1` is worse).
- `x = 8`: `5 + 1 + 1 + 1`, 4. Best 2 (`4 + 4`). **They differ.** The answer is 8.

Observations:

- **`best[x]` is a small DP.** The last token of a best payment is some value `v`, and the rest is a best payment of `x - v`. So `best[x] = 1 + min(best[x - v])` over all `v ≤ x`, with `best[0] = 0`.
- **`greedy[x]` is also a DP.** The rule first takes `t`, the largest value `≤ x`, and then simply runs again on `x - t`. So `greedy[x] = 1 + greedy[x - t]`.
- **Both are cheap.** Each amount costs at most `m = 10` steps.
- **The only open question is where to stop.**

### Brute force

The brute force does not try to be clever about the limit. It picks one that is clearly far enough for every test: `c[m]^2 + c[m]`. For `c[m] = 1000` that is about 10^6 amounts, each with about 2 · 10 steps, so about 2 · 10^7 steps. That is fine in C++ and a few seconds in Python.

```
far = c[m] * c[m] + c[m]
best[0] = 0
for x = 1 to far:
    best[x] = 1 + min over v <= x of best[x - v]
    run the rule on x by division: used = sum of (left / v), left = left % v, from the largest v down
    if used > best[x]: print x, stop
print -1
```

Why is it "plainly correct"? For every amount it checks, it computes both numbers in the most direct way. The only weak point is the limit: we picked `c[m]^2` because it is huge, not because we proved it. That is fine for a brute force. Its job is to be **obviously right on small inputs**, so that we can compare a faster idea against it. For a set like `1 2 3` it checks up to 12; for values up to 15 it checks up to 240. Those are tiny runs.

### The tempting fast ideas, and why the samples do not catch them

Now let's think about a smarter limit. Here are 2 ideas that feel right, and both pass all 3 samples.

**Tempting idea 1: stop at the largest token.** "Above `c[m]`, the rule takes `c[m]` first, and the rest is a smaller amount we already checked. So nothing new can go wrong." It sounds like a proof. On the samples it prints 8, -1 and 14, all correct, because 8 < 20 and 14 < 30.

**But this gives the wrong answer!** For `1 3 4` it checks 1 to 4, finds no failure and prints -1. The true answer is 6. Where does the "proof" break? At 6, the rule takes 4 and pays the rest 2 well. But the best payment, `3 + 3`, does not use 4 at all. The argument only shows that the rule is right **among payments that use `c[m]`**. A best payment above `c[m]` does not have to use `c[m]`.

**Tempting idea 2: only try 2 copies of each token.** "The failures always look like `4 + 4` or `7 + 7`: the rule overshoots with a big token, while 2 equal middle tokens fit exactly." On the samples it tries 2, 8 and so on, and finds 8 for `1 4 5 20` and 14 for `1 7 10 30`. Correct again.

**But this gives the wrong answer too!** For `1 3 4 5` the first failure is 7: the rule gives `5 + 1 + 1`, 3 tokens, and `4 + 3` needs 2. The 2 tokens are different. Idea 2 tries 6, 8 and 10, finds the rule fine on all of them, and prints -1.

Both mistakes have the same lesson: **a pattern that fits 3 examples is not a proof.** The samples were not chosen to break your idea. They were chosen to explain the task.

> **Note:** When a sample passes and you still have a doubt about your reasoning, that doubt is exactly what a stress test is for. It costs 10 minutes and it answers the question with a real counterexample instead of a feeling.

### How a stress test finds it

A stress test needs 3 pieces:

1. **A brute force** that is obviously correct on small inputs. We have it: check up to `c[m]^2 + c[m]`.
2. **The fast solution** we doubt.
3. **A generator** that makes many small random inputs from a **seed**, so that any failure can be produced again.

Then a loop runs both on input after input and stops at the first difference. Here is the whole thing in 1 C++ file, with the fast idea of "stop at the largest token" inside `fast`. Keep the values small (up to 15): small inputs give small, readable counterexamples.

```cpp
#include <bits/stdc++.h>
using namespace std;

int firstFail(const vector<int>& c, int limit) {  // first x < limit where the rule loses, or -1
    vector<int> best(limit, 0), greedy(limit, 0);
    int top = 0;
    for (int x = 1; x < limit; x++) {
        while (top + 1 < (int)c.size() && c[top + 1] <= x) top++;
        greedy[x] = 1 + greedy[x - c[top]];
        best[x] = INT_MAX;
        for (int i = 0; i <= top; i++) best[x] = std::min(best[x], 1 + best[x - c[i]]);
        if (greedy[x] > best[x]) return x;
    }
    return -1;
}

int brute(const vector<int>& c) { return firstFail(c, c.back() * c.back() + c.back() + 1); }
int fast(const vector<int>& c) { return firstFail(c, c.back() + 1); }  // the idea we doubt

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        int m = 2 + rng() % 3;                    // 2 to 4 values
        set<int> s = {1};
        while ((int)s.size() < m) s.insert(2 + rng() % 14);  // values up to 15
        vector<int> c(s.begin(), s.end());
        int want = brute(c), got = fast(c);
        if (want != got) {
            printf("seed %d:\n%d\n", seed, m);
            for (int v : c) printf("%d ", v);
            printf("\nbrute %d, fast %d\n", want, got);
            return 0;
        }
    }
    puts("no difference found");
}
```

The same loop in Java:

```java
import java.util.*;

public class Stress {
    static int firstFail(int[] c, int limit) {
        int[] best = new int[limit], greedy = new int[limit];
        int top = 0;
        for (int x = 1; x < limit; x++) {
            while (top + 1 < c.length && c[top + 1] <= x) top++;
            greedy[x] = 1 + greedy[x - c[top]];
            best[x] = Integer.MAX_VALUE;
            for (int i = 0; i <= top; i++) best[x] = Math.min(best[x], 1 + best[x - c[i]]);
            if (greedy[x] > best[x]) return x;
        }
        return -1;
    }

    static int brute(int[] c) { int k = c[c.length - 1]; return firstFail(c, k * k + k + 1); }
    static int fast(int[] c) { return firstFail(c, c[c.length - 1] + 1); }  // the idea we doubt

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            int m = 2 + rng.nextInt(3);
            TreeSet<Integer> s = new TreeSet<>(List.of(1));
            while (s.size() < m) s.add(2 + rng.nextInt(14));
            int[] c = s.stream().mapToInt(Integer::intValue).toArray();
            int want = brute(c), got = fast(c);
            if (want != got) {
                System.out.println("seed " + seed + ": " + Arrays.toString(c) + " brute " + want + ", fast " + got);
                return;
            }
        }
        System.out.println("no difference found");
    }
}
```

It stops almost at once. The C++ loop stops at seed 1 with `1 5 6` (brute 10, fast -1), and the Java loop, whose random numbers are different, stops at seed 2 with `1 6 10` (brute 12, fast -1). Both are real counterexamples: `5 + 5` and `6 + 6`. Now **shrink** it: remove 1 value, or lower 1 value, and run both again; keep the change if they still differ. Repeating that by hand, or by trying all sets with the largest value `2, 3, 4, ...` in order, ends at the smallest failing tests:

- **Stop at the largest token.** `3` / `1 3 4`. Brute 6, fast -1.
- **Only 2 copies of a token.** `4` / `1 3 4 5`. Brute 7, fast -1.

These tiny tests are what you print, look at, and reason about. In 3 values you can see the whole mistake.

### Optimal

So how far must we really look? There is a known result about coin systems (Kozen and Zaks, 1994): **if the rule fails at all, its smallest failing amount is less than `c[m-1] + c[m]`.** The proof is short enough to follow, and it uses only what we already have.

Let `x` be the smallest failing amount, and suppose `x ≥ c[m-1] + c[m]`. Every smaller amount is paid optimally by the rule.

1. Since `x > c[m]`, the rule takes `c[m]` first, so `greedy[x] = 1 + greedy[x - c[m]]`.
2. **No best payment of `x` contains `c[m]`.** If one did, then removing that token leaves a best payment of `x - c[m]`, so `best[x] = 1 + best[x - c[m]]`. The amount `x - c[m]` is smaller than `x`, so the rule is optimal there: `greedy[x - c[m]] = best[x - c[m]]`. Then `greedy[x] = best[x]`, and `x` is not failing. Contradiction.
3. So a best payment of `x` uses only values up to `c[m-1]`. Take any token `v` in it. Then `x - v ≥ x - c[m-1] ≥ c[m]`. The amount `x - v` is smaller than `x`, so the rule pays it optimally, and since `x - v ≥ c[m]`, the rule's payment of `x - v` **starts with `c[m]`**.
4. Put `v` back: that gives a payment of `x` with `1 + best[x - v] = best[x]` tokens, so it is a best payment, and it contains `c[m]`. That breaks step 2. Contradiction again.

So the smallest failing amount, if it exists, is below `c[m-1] + c[m]`. Checking `x = 1 .. c[m-1] + c[m] - 1` is enough, and if none fails, -1 is correct. For `m = 1` there is nothing to check at all.

And the stress test agrees: run the loop above with `fast` using this bound, and it finds no difference. That does not replace the proof, but it is a strong sign that we did not slip in an index.

Let's check the bound on our examples. For `1 4 5 20`, the bound is `5 + 20 = 25`, and the answer 8 is below it. For `1 3 4` it is 7, and the answer 6 is below it. For `1 999 1000` it is 1999, and the answer is 1998, right at the edge: the rule pays 1998 as `1000` plus 998 ones, while `999 + 999` needs 2. So the bound is tight.

**C++: both DPs up to the bound.**

```cpp
int limit = (m >= 2) ? c[m - 2] + c[m - 1] : 1;
vector<int> best(limit, 0), greedy(limit, 0);
int top = 0;
for (int x = 1; x < limit; x++) {
    while (top + 1 < m && c[top + 1] <= x) top++;
    greedy[x] = 1 + greedy[x - c[top]];
    int fewest = INT_MAX;
    for (int i = 0; i <= top; i++) fewest = std::min(fewest, best[x - c[i]]);
    best[x] = 1 + fewest;
    if (greedy[x] > best[x]) { cout << x << "\n"; return 0; }
}
cout << -1 << "\n";
```

`top` only moves forward, because `x` only grows. `c[top]` is the largest value `≤ x`, the token the rule takes first.

**Java: the same.**

```java
int limit = (m >= 2) ? c[m - 2] + c[m - 1] : 1;
int[] best = new int[limit], greedy = new int[limit];
int top = 0;
for (int x = 1; x < limit; x++) {
    while (top + 1 < m && c[top + 1] <= x) top++;
    greedy[x] = 1 + greedy[x - c[top]];
    int fewest = Integer.MAX_VALUE;
    for (int i = 0; i <= top; i++) fewest = Math.min(fewest, best[x - c[i]]);
    best[x] = 1 + fewest;
    if (greedy[x] > best[x]) { System.out.println(x); return; }
}
System.out.println(-1);
```

The arrays have `limit` boxes, from 0 to `limit - 1`, and `x - c[i]` is never negative because only values up to `c[top] ≤ x` are used.

## Writing The Solution

This is the blank-file problem of the chapter: you write the whole program, reading and all. Sanity checks first:

- Is the loop bound `c[m-1] + c[m]` (in 0-based code `c[m-2] + c[m-1]`), and does `m = 1` avoid reading `c[-1]`?
- Is `best[0] = 0`, and does the DP only use values `≤ x`?
- Does `greedy[x]` use the **largest** value `≤ x`, including `x` itself when `x` is a token?
- Do you print the **first** failing amount and stop?
- Is -1 printed when the loop ends without a failure?

[[code-tabs]]

All 5 programs fill `greedy` and `best` together and stop at the first amount where they differ. The largest bound is `999 + 1000`, so every number fits in an `int`, and the work is at most about 2000 · 10 steps.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 numbers side by side.

[[visual:token-dry-run]]

For the amounts 1 to 7 both arrays agree. At 8 the rule takes 5 and needs 4 tokens, while the DP finds 2, so 8 is printed.

**Time complexity:** O((c[m-1] + c[m]) · m), at most about 2 · 10^4 steps. The brute force does O(c[m]^2 · m), about 2 · 10^7 steps for `c[m] = 1000`.

**Space complexity:** O(c[m]) for the 2 arrays.

Interesting observations:

- **Greedy is a DP too.** `greedy[x] = 1 + greedy[x - t]` with `t` the largest token `≤ x`. Seeing it this way makes the comparison with `best[x]` 1 line.
- **The answer can be above every token.** `1 3 4` fails at 6. Any limit of `c[m]` is wrong.
- **The bound `c[m-1] + c[m]` is tight.** `1 999 1000` fails at 1998.
- **A stress test turns a doubt into a 3-number example.** Both tempting ideas fail on sets of 3 or 4 values.

How we tested it:

- The brute force, checking up to `c[m]^2 + c[m]`, checked every small test.
- Sets whose first failure is above `c[m]` (`1 3 4`, `1 6 10`, `1 10 25`, and generated ones) catch the "stop at the largest token" idea.
- Sets whose first failure is not 2 copies of a token (`1 5 6 9` and generated ones) catch the "2 · c[i]" idea.
- Sets where the rule is always best (powers of 2, odd values, chains of multiples, Indian-like values) check the -1 output.
- `1 999 1000` checks the far end of the bound.

Common mistakes:

- Stopping the search at `c[m]`.
- Trying only special amounts like `2 · c[i]` or `c[i] + c[i+1]`.
- Forgetting that `greedy[x]` must use the largest token `≤ x`, not `< x`.
- Reading `c[m-2]` when `m = 1`.
- Printing the last failing amount in the range instead of the first.

Related problems in this chapter: `compare-two-outputs` (the compare step of a stress test, done exactly), `floor-and-ceil-mean` (a bug that only negative inputs reveal), and `seeded-generator-stats` (the seeded generator itself).

Interview follow-ups:

- **What if `m` is large, like 100, and values reach 10^9?** The DP up to `c[m-1] + c[m]` is too big. There is an O(m^3) test by Pearson (1994) that builds a few candidate amounts from the greedy payments of `c[i] - 1`; it is a good topic to read about later.
- **What if you must print the payment too, not just the amount?** Store, for each `x`, the token that gave `best[x]`, and walk back from the answer.
- **What if a token value may be missing, so some amounts cannot be paid?** Then `c[1]` is not 1, `best[x]` can be "impossible", and the rule can get stuck. Both need a special value for "cannot pay".
- **How would you shrink a failing test automatically?** Try removing each value (not the 1) and lowering each value by 1, keep any change that still fails, and repeat until no change helps.

**Revision card:** `greedy[x] = 1 + greedy[x - largest ≤ x]`, `best[x] = 1 + min best[x - v]`; check `x < c[m-1] + c[m]`; first `x` with `greedy > best`, else -1; stress against a brute up to `c[m]^2`.

**A rule that works on 3 samples is a guess; a brute, a seeded generator and a compare loop turn that guess into either a proof you trust or a 3-number counterexample you can read.**
