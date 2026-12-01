## Problem

**For each `n`, print `n` different integers, none of them 0, each between `-10^9` and `10^9`, whose sum is exactly 0. If no such list exists, print `-1`. There are `t` values of `n`.**

```
Input:
4
4
1
5
3

Output:
1 -1 2 -2
-1
1 2 -3 4 -4
1 2 -3
```

For `n = 4` the list `1 -1 2 -2` has 4 different entries, none is 0, and `1 - 1 + 2 - 2 = 0`. For `n = 1` there is only 1 entry, it is not 0, so the sum is not 0: the answer is `-1`. For `n = 5` the list `1 2 -3 4 -4` works, and for `n = 3` the list `1 2 -3` works.

This is a **construction** problem. Many lists are right. `5 -2 -3` is a perfectly good answer for `n = 3`. The checker tests the rules, not our exact numbers.

## Understand The Problem

Let's read the 3 rules once more and turn each one into something a program can test.

- **Exactly `n` entries.** Not `n - 1`, not `n + 1`.
- **No entry is 0.** So every entry is either positive (money in) or negative (money out).
- **No 2 entries are equal.** `3` and `3` together are not allowed. `3` and `-3` are fine: they are different numbers.
- **The sum is exactly 0.**
- **Every entry is between `-10^9` and `10^9`.** This looks like a harmless detail. Remember it: it kills one natural idea later.

The shape of the solution, before we know it:

```
read n -> is a ledger possible at all? -> no: print -1 -> yes: write n entries that follow the rules
```

> **Note:** In a "print any answer" task, the sample output shows **one** valid answer, chosen by the problem setter. Your program may print a completely different list and still get Accepted. If you find yourself trying to reproduce the sample's exact numbers, stop and re-read the rules instead.

### Questions about the input

- How many ledgers? **Up to 10^4.**
- How big is `n`? **From 1 to 10^5,** and the `n` values of all ledgers add up to at most 10^5. So we may print up to 10^5 numbers in total.
- Is `n` always at least 1? **Yes.** There is no empty ledger.

### Questions about the output

- Is the answer unique? **No,** for every `n ≥ 2` there are many.
- When is `-1` right? **We have to find out.** It must be exactly the `n` for which no list exists. Printing `-1` for an `n` that has a list is a wrong answer.
- How large may the numbers be? **At most `10^9` in size.** So a construction that makes numbers grow fast with `n` is dangerous.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

For a construction problem, the best first step is to **solve the smallest cases by hand** and watch for a pattern.

**Example 1:** `n = 1` → `-1`.

**Why this example?** It is the only case that fails. With 1 entry, the sum **is** that entry. It must be 0 to balance, but 0 is forbidden. So no list exists. This is the whole `-1` rule.

**Example 2:** `n = 4` → `1 -1 2 -2`.

**Why this example?** It shows the most natural idea: **pairs that cancel.** `k` and `-k` are different (because `k ≠ 0`), and their sum is 0. Put 2 such pairs side by side and the whole list sums to 0.

**Example 3:** `n = 5` → `1 2 -3 4 -4`.

**Why this example?** Pairs alone cannot fill an odd number of places. We need a small group of **3** entries that cancel by themselves, and then pairs that do not repeat any of those 3 values.

Let's start from index 0 and do each `n` from 1 to 6 by hand:

- `n = 1`: impossible, as above.
- `n = 2`: `1 -1`. Sum 0. Every list for `n = 2` looks like `a, -a`.
- `n = 3`: can we use a pair? `1 -1` uses 2 places, and the third entry would have to be 0. Not allowed. So we need 3 entries that cancel **without** a pair, like `1 + 2 - 3 = 0`. That works: `1 2 -3`.
- `n = 4`: `1 -1 2 -2`.
- `n = 5`: `1 2 -3`, plus 1 pair. The pair `1 -1` would repeat the 1, `2 -2` would repeat the 2, and `3 -3` would repeat the -3. The first safe pair is `4 -4`. So `1 2 -3 4 -4`.
- `n = 6`: `1 -1 2 -2 3 -3`.

Observations:

- **Only `n = 1` fails.** For every `n ≥ 2` we found a list.
- **Even `n`:** `n / 2` pairs.
- **Odd `n ≥ 3`:** 1 triple that cancels, plus `(n - 3) / 2` pairs.
- **The pairs must avoid the triple's values.** The triple uses `1`, `2` and `-3`, so the absolute values 1, 2 and 3 are taken. Starting the pairs at 4 is always safe.

### Brute force

The plain way: search for a list. Since we know (from the hand runs) that small numbers are enough, try every set of `n` different non-zero values from `-n` to `n`, and print the first set whose sum is 0.

```
pool = [-n, ..., -1, 1, ..., n]
for every set S of n values from pool:
    if sum(S) == 0: print S, stop
print -1
```

It is correct for small `n`: if a list exists, our hand-built list fits in `-n..n`, so the search finds some list; for `n = 1` the pool is `{-1, 1}`, no single value is 0, and it prints `-1`. That is our `brute.py`.

How slow is it? The pool has `2n` values, and we choose `n` of them: `C(2n, n)` sets. For `n = 10` that is 184756, fine. For `n = 20` it is about 1.4 · 10^11. For `n = 10^5` it is a number with about 60000 digits. The search is a checking tool for `n` up to about 10, nothing more.

And like every search, it does not tell us **why** `n = 1` fails. We want a rule and a recipe.

### Optimal

**The `-1` rule.** For `n = 1`, the sum is the single entry, which is not 0. So **`n = 1` has no answer.** For every `n ≥ 2` we will give a list, so that is the only `-1`.

**The construction.**

- **`n` even:** write `1 -1 2 -2 ... (n/2) -(n/2)`.
- **`n` odd, `n ≥ 3`:** write `1 2 -3`, then `4 -4 5 -5 ...` until there are `n` entries. The pairs are `k, -k` for `k = 4, 5, ..., 3 + (n - 3) / 2`.

**Why is it valid?** We check each rule.

- **Count:** even `n` gets `n / 2` pairs, which is `n` entries. Odd `n` gets 3 entries plus `(n - 3) / 2` pairs, which is `3 + (n - 3) = n` entries.
- **No 0:** every pair uses `k ≥ 1`, and the triple is `1, 2, -3`. None is 0.
- **All different:** inside the pairs, the absolute values `k` are all different, and `k ≠ -k`. In the odd case the triple's absolute values are 1, 2, 3, and the pairs start at 4, so no pair can repeat a triple value.
- **Sum 0:** every pair sums to 0, and `1 + 2 - 3 = 0`.
- **Range:** the largest absolute value is at most `n / 2 + 3`, which is at most 50003. That is far below `10^9`.

So the rule is complete: **`-1` exactly when `n = 1`; otherwise the recipe works.**

Let's walk Example 3, `n = 5`. It is odd, so we write `1 2 -3` (3 entries, sum 0). We need 2 more. Start at `k = 4`: write `4 -4`. Now there are 5 entries. Check: `1 + 2 - 3 + 4 - 4 = 0`; the values 1, 2, -3, 4, -4 are all different; none is 0. Done.

Now the tempting wrong turns. Each of these is a real program we have seen.

The first wrong turn: "pairs cancel, and for odd `n` I need 1 more entry that changes nothing, so I add a 0." The sum is still 0. **But this gives the wrong answer!** Rule 1 says no entry may be 0. For `n = 5` it prints `1 -1 2 -2 0`. The checker reads every entry and rejects the 0. The lesson: when a construction needs a "do nothing" element, check whether the rules allow one. Here they do not, and that is exactly why odd `n` needs the triple.

The second wrong turn: "pairs are the only way to cancel, so odd `n` is impossible." It sounds like a proof, but it is a guess. `1 + 2 - 3 = 0` cancels with 3 entries and no pair at all. A program built on this guess prints `-1` for `n = 3`, `5`, `7`, ... and fails on every one of them. The lesson: a claim of impossibility needs a real invariant, like "the single entry is the sum" for `n = 1`. "I could not think of a way" is not an invariant.

The third wrong turn is a repetition. Write `1 2 -3` for odd `n`, then start the pairs at `k = 1` as in the even case. For `n = 5` that is `1 2 -3 1 -1`: the 1 appears twice. For `n = 3` the bug is hidden (no pairs are needed), which is why such a program passes the sample with `n = 3` and fails later. The lesson: when you glue 2 pieces of a construction together, check that they do not share values.

The fourth wrong turn is the most interesting one. A clever idea: write `1, 2, ..., n - 1`, all different and positive, and then 1 last entry equal to minus their sum, `-(1 + 2 + ... + (n - 1)) = -(n - 1) · n / 2`. The sum is 0, nothing repeats (the last entry is negative, the others positive), nothing is 0 for `n ≥ 2`. It works for small `n`! For `n = 4` it prints `1 2 3 -6`. **But for large `n` the last entry is huge.** For `n = 10^5` it is `-4999950000`, about 5 · 10^9, outside `-10^9..10^9`. The limit is crossed when `(n - 1) · n / 2 > 10^9`, which is around `n = 44722`. In C++ or Java with a 32-bit `int`, the product `(n - 1) · n` would even overflow first and print garbage. The lesson: **a construction must respect every bound in the statement, not just the main property.** Our pairs keep every value near `n / 2`.

> **Note:** For any construction, write down the largest number it prints, as a formula in `n`, and compare it with the limit. "Values at most `10^9`" is often there precisely to rule out the "dump everything into the last element" trick.

**C++: `-1` for `n = 1`, then the triple for odd `n`, then pairs.**

```cpp
if (n == 1) { out += "-1\n"; continue; }
vector<int> vals;
int k = 1;
if (n % 2 == 1) {
    vals = {1, 2, -3};
    k = 4;
}
while ((int) vals.size() < n) {
    vals.push_back(k);
    vals.push_back(-k);
    k++;
}
for (int i = 0; i < n; i++) {
    out += to_string(vals[i]);
    out += (i + 1 < n ? ' ' : '\n');
}
```

The loop adds 2 entries at a time. For even `n` it starts from an empty list; for odd `n` it starts from 3 entries. In both cases `n - vals.size()` is even, so the loop stops exactly at `n`.

**Java: the same with an ArrayList.**

```java
if (n == 1) { out.append("-1\n"); continue; }
List<Integer> vals = new ArrayList<>();
int k = 1;
if (n % 2 == 1) {
    vals.addAll(Arrays.asList(1, 2, -3));
    k = 4;
}
while (vals.size() < n) {
    vals.add(k);
    vals.add(-k);
    k++;
}
for (int i = 0; i < n; i++) out.append(vals.get(i)).append(i + 1 < n ? ' ' : '\n');
```

All the output goes into 1 StringBuilder and is printed once at the end. With up to 10^5 numbers, printing them one by one with `System.out.println` would still pass here, but the buffer is the habit to build.

## Writing The Solution

Sanity checks first:

- Does `n = 1` print `-1`, and only `n = 1`?
- For odd `n`, does the triple come first and do the pairs start at 4?
- Does the loop stop at exactly `n` entries, for both parities?
- Is every value printed between `-10^9` and `10^9`? (Ours stay below 50004.)
- Is the output 1 line per ledger, with single spaces?

[[code-tabs]]

All 5 programs follow the same recipe. The C version prints the numbers directly instead of storing them. The Python version builds a list `vals` and joins it with spaces.

## Testing / Reflection

Let's run the code on Example 1, the 4 ledgers `4, 1, 5, 3`, and watch each list grow.

[[visual:ledger-dry-run]]

`n = 4` takes 2 pairs. `n = 1` is refused at once. `n = 5` takes the triple and the pair `4 -4`. `n = 3` is just the triple.

**Time complexity:** O(n) per ledger, O(total of `n`) overall, at most 10^5 numbers to write.

**Space complexity:** O(n) for the list, or O(1) if we print as we go, like the C version.

**How would you write the checker?** Here is the plan our `checker.py` follows, and it is worth knowing for every "print any answer" problem:

1. For each `n`, decide yourself whether an answer exists: `n ≥ 2`. Do not believe the contestant's `-1`.
2. If no answer exists, the next token must be `-1`.
3. Otherwise read exactly `n` tokens. Each must be an integer, not 0, inside `-10^9..10^9`.
4. Put them in a set: the set must have `n` elements (all different).
5. The sum must be 0. Python integers do not overflow; in C++ use `long long` for this sum.
6. After the last ledger, any extra token is an error.

Checking with a brute force on small `n` is a second, independent test of the construction. The brute may print `-3 1 2` where we print `1 2 -3`; the checker accepts both.

Interesting observations:

- **The only impossible case is forced by 1 line of reasoning:** with 1 entry, the sum is the entry.
- **Pairs handle even sizes, and 1 odd gadget handles odd sizes.** This "pairs plus 1 fix-up group" pattern returns again and again in construction problems.
- **Gluing pieces needs a disjointness check.** The triple and the pairs must not share values.
- **Bounds are part of the problem.** The "minus the sum" trick is correct in spirit and wrong for large `n`.

How we tested it:

- Ledgers with `n = 1`, alone and 10^4 times, check the `-1` rule.
- Odd `n` from 3 to 99999 catch the 0 filler and the "odd is impossible" belief.
- `n = 5`, 10^4 times, catches pairs that restart at 1 after the triple.
- `n = 10^5` and `n = 99999` catch the "minus the sum" trick, whose last entry leaves the range.
- Random mixes check that every line is right for every parity.

Common mistakes:

- Filling an odd ledger with a 0.
- Printing `-1` for every odd `n`.
- Starting the pairs at 1 after the triple, so values repeat.
- Printing `0` for `n = 1`.
- Using `1, 2, ..., n - 1, -(sum)` and leaving the value range for large `n`.
- Computing a sum in a 32-bit `int` while checking.

Related problems in this chapter: `palindrome-from-letter-counts` (pairs again, with a parity invariant for the `-1`), `array-with-mex-k` (a list that must miss exactly 1 number), and `coprime-seat-pairs` (pairing numbers so that each pair has a property).

Interview follow-ups:

- **What if all entries must be between `-n` and `n`?** Our construction already fits: its largest value is about `n / 2 + 3`, which is at most `n` for `n ≥ 6`, and you can check `n = 3, 5` by hand.
- **What if the sum must be `s` instead of 0?** Build a 0-sum list for `n - 1` entries and add `s` as the last entry, if `s` is not already used and not 0; otherwise shift 1 pair.
- **What if all entries must be positive?** Then the sum is positive and can never be 0: always `-1`. That is an invariant from signs.
- **What if the absolute values must also be all different?** Pairs are no longer allowed. Use `1, 2, ..., n - 1` and minus their sum when it fits the range, and look for a smarter fix-up when it does not.
- **What is the smallest possible largest absolute value?** That is a harder question: try to spread the values evenly, using `1..m` and `-1..-m` as close to balanced as you can.

**Revision card:** `n = 1` → `-1`; even `n` → `1 -1 2 -2 ...`; odd `n` → `1 2 -3` then `4 -4 5 -5 ...`; check count, no 0, distinct, sum 0, range.

**Prove the impossible case with a real invariant, cover the rest with small reusable pieces, and before you trust the pieces, check that they never collide and never break a bound.**
