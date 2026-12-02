## Problem

**Given `n` students and `k` coaches, split the students so that every coach gets at least 1 student and all `k` counts are odd, or all `k` counts are even. Print 1 such split, or `NO` if none exists. There are `t` trips.**

```
Input:
4
10 3
9 3
8 5
5 1

Output:
YES
2 2 6
YES
1 1 7
NO
YES
5
```

For 10 students in 3 coaches, 3 odd counts can never add up to 10, but 2, 2 and 6 can. For 8 students in 5 coaches, neither kind works, so we print `NO`.

## Understand The Problem

This is a "build something" problem: we do not compute 1 number, we construct a split. Such problems have 2 parts, and it helps to keep them apart:

1. **When is it possible?** We need an exact condition, because printing `NO` when a split exists is wrong, and printing a broken split is wrong too.
2. **If it is possible, how do we build 1 split?** Any valid split is accepted, so we may choose the easiest one to build.

What makes a split valid:

- **Exactly `k` numbers**, 1 per coach.
- **Each number is at least 1.** No coach travels empty.
- **They add up to `n`.** Every student travels.
- **They are all odd, or all even.** Not a mix.

What the output looks like: `YES` and then the `k` counts on the next line, or just `NO`. Since many splits can be right, the judge uses a checker that tests these 4 rules, not a fixed expected text.

The shape of the solution, before we know it:

```
for each trip: try an all-odd split -> else try an all-even split -> else print NO
```

### Questions about the input

- How many trips? **Up to 1000.**
- How many students? **From 1 to 10^9.** So we cannot try every split, or even loop up to `n`.
- How many coaches? **From 1 to 100.** So printing `k` numbers per trip is cheap: at most 1000 · 100 = 10^5 numbers in total.
- Can `n` be smaller than `k`? **Yes.** Then some coach would be empty, so the answer must be `NO`.

### Questions about the output

- Can several answers be right? **Yes.** For 9 students in 3 coaches, `1 1 7`, `3 3 3` and `1 3 5` are all fine. Print any one.
- Is a count of 0 allowed? **No.** 0 is even, so it is tempting, but every coach needs at least 1 student.
- Does a single coach always work? **Yes.** With `k = 1` the only split is `n` itself, and 1 number is all odd or all even by itself.

> **Note:** In a constructive problem, first find the exact condition for "possible", then pick the simplest construction you can prove. Testing the condition on 3 or 4 tiny cases by hand catches most bugs before any code exists.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement never says which tool to use. The clues: **"all odd or all even"** is a question about **parity**, the lowest bit of a number. And **"print any valid split"** says this is a constructive problem: we only need 1 answer we can prove, not the best one. Parity is the lowest bit of a number, from the S4 chapter on bit manipulation basics, and "any valid answer" is the S4 chapter on constructive basics.

Let's work out examples first.

**Example 1:** `n = 10, k = 3` → `2 2 6`.

**Why this example?** The all-odd split is impossible, and the all-even split works. A solution that only tries odd fails here.

**Example 2:** `n = 9, k = 3` → `1 1 7`.

**Why this example?** Now the all-odd split works. The all-even split is impossible, because 3 even numbers add up to an even total, and 9 is odd.

**Example 3:** `n = 8, k = 5` → `NO`.

**Why this example?** It is the case where both fail, for 2 different reasons. All odd fails by parity: 5 odd numbers add up to an odd total, never 8. All even fails by size: 5 even counts, each at least 2, need at least 10 students, and there are only 8.

Let's start from index 0 and think about parity. Each odd number is "even + 1". So a sum of `k` odd numbers is "even + `k`", and its parity is the parity of `k`. A sum of `k` even numbers is always even.

Observations:

- **All odd needs `n` and `k` to have the same parity.** Because `k` odd numbers add up to a number with the parity of `k`. In other words, `n - k` must be even.
- **All odd also needs `n ≥ k`.** The smallest odd count is 1, so `k` coaches need at least `k` students.
- **All even needs `n` to be even.** Any sum of even numbers is even.
- **All even also needs `n ≥ 2k`.** The smallest positive even count is 2, so `k` coaches need at least `2k` students.
- **These conditions are enough.** If `n ≥ k` and `n - k` is even, then `1, 1, ..., 1, n - (k - 1)` works: the last count is `n - k + 1`, which is odd (even + 1) and at least 1. If `n ≥ 2k` and `n` is even, then `2, 2, ..., 2, n - 2(k - 1)` works: the last count is even and at least 2.

Let's check the 3 examples with these rules:

- `10, 3`: `10 - 3 = 7` is odd, so all odd fails. `10` is even and `10 ≥ 6`, so all even works: `2 2 6`.
- `9, 3`: `9 - 3 = 6` is even and `9 ≥ 3`, so all odd works: `1 1 7`.
- `8, 5`: `8 - 5 = 3` is odd, so all odd fails. `8` is even but `8 < 10`, so all even fails. `NO`.

A small table makes the pattern easy to see. With `k = 2` coaches: `n = 1` is `NO` (too few students), `n = 2` gives `1 1`, `n = 3` is `NO`, `n = 4` gives `1 3`, `n = 5` is `NO` and `n = 6` gives `1 5`. Every odd `n` fails, however large, because 2 numbers of the same parity always add up to an even total. With `k = 3` coaches: `n = 3` gives `1 1 1`, `n = 4` is `NO`, `n = 5` gives `1 1 3`, `n = 6` gives `2 2 2`, `n = 7` gives `1 1 5` and `n = 8` gives `2 2 4`. From `n = 6 = 2k` on, every `n` works for `k = 3`. So the picture is: below `2k` only the odd kind can help, and from `2k` on an even `n` always works, while an odd `n` works only when `k` is odd too.

### Brute force

The plainly correct way is a search. For 1 kind (odd or even), let `can[j][s]` say whether `j` coaches can hold exactly `s` students with counts of that kind. Then

```
can[0][0] = true
can[j][s] = true if some allowed count v (v <= s) has can[j - 1][s - v] = true
```

If `can[k][n]` is true, walk back from `(k, n)`: pick any `v` that worked, give it to a coach, and continue from `(k - 1, n - v)`. This builds a valid split without any parity reasoning, so it is a good check of our formula.

How slow is it? The table has `k · n` cells, and each cell tries up to `n / 2` values, so about `k · n^2 / 2` steps. With `n = 10^9` that is hopeless: even the table alone would need 10^11 cells. Our `brute.py` runs it on small numbers. For big `n` it first shrinks `n` by an even amount to about 300 (adding 2 students to 1 coach never changes that coach's parity, and 300 is already more than `2k`), and gives the removed students back to the last coach. That keeps the brute force honest on every test it checks.

### Optimal

Turn the observations into code. For each trip:

1. Compute `left_odd = n - (k - 1)`, what the last coach gets after `k - 1` coaches take 1 each. If `left_odd ≥ 1` and `left_odd` is odd, print `YES`, then `k - 1` ones and `left_odd`.
2. Otherwise compute `left_even = n - 2(k - 1)`, what the last coach gets after `k - 1` coaches take 2 each. If `left_even ≥ 2` and `left_even` is even, print `YES`, then `k - 1` twos and `left_even`.
3. Otherwise print `NO`.

Why these 2 checks are the same as the conditions above: `left_odd ≥ 1` means `n ≥ k`, and `left_odd` odd means `n - k + 1` odd, so `n - k` even. `left_even ≥ 2` means `n ≥ 2k`, and `left_even` even means `n` even, because `2(k - 1)` is even. So we check exactly the right conditions, and the numbers we print are the proof.

Let's walk Example 2 from the samples, the trip `12 6`:

- `left_odd = 12 - 5 = 7`. It is at least 1 and odd. Print `YES` and `1 1 1 1 1 7`.

The even split `2 2 2 2 2 2` is also right, and the checker would accept it. We try odd first only because it comes first in our code.

And the trip `3 5`:

- `left_odd = 3 - 4 = -1`. Less than 1: fail.
- `left_even = 3 - 8 = -5`. Less than 2: fail.
- Print `NO`.

**Why is it correct?** If our program prints `YES`, the printed counts are `k` positive numbers of one parity that add up to `n`: `(k - 1) · 1 + (n - k + 1) = n` and `(k - 1) · 2 + (n - 2k + 2) = n`. If our program prints `NO`, then `n < k` or `n - k` is odd, so no all-odd split exists (shown by the parity argument and the "at least 1" bound), and `n < 2k` or `n` is odd, so no all-even split exists (by the parity argument and the "at least 2" bound). So `NO` is printed only when nothing works.

Now the tempting wrong turns.

The first is to try only the all-odd split. Many learners see "odd" first, solve that case, and print `NO` otherwise. On the trip `9 3` this works. **But this gives the wrong answer!** On `10 3` the odd split fails, and the program prints `NO`, although `2 2 6` is fine. The lesson: when a statement says "this **or** that", both branches need their own check.

The second wrong turn is the bound of the even case. A learner checks "`n` is even and `n ≥ k`", copying the bound from the odd case. On `8 5` the program prints `2 2 2 2 0`. That last coach is empty, which the rules forbid. The bound must come from the smallest count of this kind: 2 for even, so `n ≥ 2k`.

> **Note:** For "each part is at least `m`", the total must be at least `k · m`. The value of `m` changes with the kind of part: 1 for any positive count, 1 for odd counts, 2 for positive even counts. Check the bound with the smallest legal part, not with 1 by habit.

The third wrong turn is parity without size. "`n` and `k` have the same parity, so all odd works" sounds complete. But for `3 5` it prints `1 1 1 1 -1`. Parity is a necessary condition, not a sufficient one: every coach still needs 1 student.

**C++: try odd, then even, then NO.**

```cpp
long long left_odd = n - (k - 1);
if (left_odd >= 1 && left_odd % 2 == 1) {
    cout << "YES\n";
    for (int i = 0; i < k - 1; i++) cout << 1 << " ";
    cout << left_odd << "\n";
    continue;
}
long long left_even = n - 2 * (k - 1);
if (left_even >= 2 && left_even % 2 == 0) {
    cout << "YES\n";
    for (int i = 0; i < k - 1; i++) cout << 2 << " ";
    cout << left_even << "\n";
} else {
    cout << "NO\n";
}
```

The `left_odd % 2 == 1` test is safe here only because we checked `left_odd >= 1` in the same condition first. In C++ and Java, `%` of a negative number is negative or 0 (division goes toward zero), so `-3 % 2` is `-1`, not 1. Testing "odd" as `% 2 != 0` would be the safer habit.

**Java: the same, with a `StringBuilder` for fast output.**

```java
long leftOdd = n - (k - 1);
if (leftOdd >= 1 && leftOdd % 2 == 1) {
    out.append("YES\n");
    for (int i = 0; i < k - 1; i++) out.append("1 ");
    out.append(leftOdd).append('\n');
    continue;
}
long leftEven = n - 2L * (k - 1);
if (leftEven >= 2 && leftEven % 2 == 0) {
    out.append("YES\n");
    for (int i = 0; i < k - 1; i++) out.append("2 ");
    out.append(leftEven).append('\n');
} else {
    out.append("NO\n");
}
```

## Writing The Solution

Sanity checks first:

- Does the program try both kinds, odd and even?
- Is the odd bound `n ≥ k` and the even bound `n ≥ 2k`?
- Is every printed count at least 1?
- Are exactly `k` counts printed, and do they add up to `n`?
- Is `YES` on its own line and the counts on the next line?

[[code-tabs]]

All 5 programs try the all-odd split with `k - 1` ones, then the all-even split with `k - 1` twos, and print `NO` if both fail. `n` up to 10^9 fits in an `int`, but the programs use 64-bit values for `n` and the leftovers anyway, so no subtraction can surprise us. Java and Python build the whole output first and print it once.

## Testing / Reflection

Let's run the code on the first sample and watch each trip try its 2 kinds.

[[visual:coach-split-dry-run]]

For `10 3` the odd try leaves 8, an even number, so it moves to the even try, which leaves 6. For `8 5` both tries fail: 4 is even, and 0 is too small.

**Time complexity:** O(k) per trip, just to print the counts. In total O(t · k), at most 10^5 numbers.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Parity of a sum depends only on how many odd terms it has.** `k` odd numbers have the parity of `k`.
- **"Possible" needs 2 checks here: parity and size.** Parity alone misses empty coaches, size alone misses the odd totals.
- **The easiest construction uses the smallest legal parts.** Give the minimum to `k - 1` coaches and the rest to the last one; if that fails, nothing of that kind works.
- **Any valid answer means a checker.** We tested our own output with the same checker the judge uses.

How we tested it:

- The brute force, a table search that knows nothing about parity, checked every small test.
- Trips like `10 3` catch "only odd".
- Trips like `8 5` and `4 3` catch the even bound `n ≥ k`.
- Trips with `n < k`, like `3 5` and `99 100`, catch "parity only".
- Trips at exactly `n = 2k`, like `198 99`, check the even bound from the other side.
- Trips with `n` near 10^9 and `k = 100` check the size of the output and the 64-bit leftovers.

Common mistakes:

- **Trying only 1 kind.** The statement says "or", so both kinds need a check.
- **Using `n ≥ k` for the even case.** This is an off-by-one in the bound, the same family as the stage's off-by-one-in-a-window mistake: the smallest even part is 2, not 1.
- **Parity without size.** A negative or 0 last count slips through.
- **`% 2 == 1` on a negative number** in C++ or Java gives false, because `/` and `%` go toward zero for negatives, which is one of the stage's 10 common mistakes. Check the size first, or test `% 2 != 0`.
- **Printing the counts on the same line as `YES`.** The format puts them on the next line.

Related problems in this ladder: `and-beats-xor-pairs` (where the highest bit decides everything, as the lowest bit does here) and `double-triple-equal-scores` (another "possible or -1" question decided by what can never change).

Interview follow-ups:

- **What if the counts had to be all different?** Then the smallest all-odd split is `1, 3, 5, ...`, which adds up to `k^2`, and the smallest all-even one is `2, 4, ..., 2k`, which adds up to `k(k + 1)`. Check those bounds and parity, then put the extra on the last coach.
- **What if each coach had a capacity `c`?** All counts must also be at most `c`. Spread the extra over the coaches in steps of 2 instead of giving it all to the last one.
- **What if you had to count the splits?** With all odd parts, write each as `2y + 1`; the `y`s add up to `(n - k) / 2`, and the number of ways is a binomial coefficient, a stars-and-bars count.
- **What if 3 kinds were allowed, like "all multiples of 3"?** The same plan: the smallest legal part times `k` is the size bound, and the remainder modulo the step is the "parity" condition.
- **What if `k` were up to 10^9?** Then printing `k` numbers is too much; print the answer compressed, as "`k - 1` coaches of 1 and 1 coach of `n - k + 1`".

**Revision card:** all odd ⇔ `n ≥ k` and `n - k` even, print `k - 1` ones and the rest; all even ⇔ `n ≥ 2k` and `n` even, print `k - 1` twos and the rest; else `NO`.

**In a constructive problem, find the exact condition first, then build the answer from the smallest legal pieces and put the rest in 1 place.**
