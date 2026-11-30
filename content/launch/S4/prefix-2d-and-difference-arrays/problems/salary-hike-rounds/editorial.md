## Problem

**`n` tailors start with pays `a[1..n]`. `q` rounds each add `x` rupees (maybe negative) to the pay of tailors `l` to `r`. Print the highest final pay and the smallest tailor number that has it.**

```
Input:
5 3
300 200 500 400 100
1 3 150
2 5 -50
4 5 200

Output:
600 3
```

The final pays are `300 + 150 = 450`, `200 + 150 - 50 = 300`, `500 + 150 - 50 = 600`, `400 - 50 + 200 = 550` and `100 - 50 + 200 = 250`. The highest is 600, and it belongs to tailor 3.

## Understand The Problem

Let's not jump to code. Let's first split the task into the parts it is made of.

There are 2 jobs here, one after the other:

1. **Apply `q` range updates** to an array that does not start at 0: it starts at the pays `a[1..n]`.
2. **Find the maximum** of the final array, with the **smallest index** on a tie.

The first job is the one this chapter is about. A round touches a whole block of tailors, and we only need the final pays, after all rounds. So all the updates come first and all the reading comes after. That is the order where a **difference array** shines.

The second job looks easy, but it hides 3 traps, and each one is a real wrong answer.

The details that decide the output:

- **The final pay is `a[i]` plus all the raises of tailor `i`.** The starting pay counts. A big raise on a small pay can still lose.
- **`x` can be negative.** So a final pay can be smaller than the starting pay, and it can even go below 0.
- **Ties go to the smallest tailor number.** If tailors 2 and 4 both end at the top, we print 2.
- **We print 2 numbers:** the pay, then the tailor number, which is 1-based.

The shape of the solution, before we know it:

```
read a -> for every round: note "x more for tailors l..r" -> work out every final pay -> keep the highest (smallest number on ties) -> print pay and number
```

> **Note:** When a problem is "do some updates, then find the best", solve the two halves separately and test each one alone. Most wrong answers here come from the second half, the "easy" maximum, not from the range updates.

### Questions about the input

- How many tailors? **From 1 to 10^5.**
- How many rounds? **From 1 to 10^5.**
- How big is a starting pay? **From 1 to 10^9.** Always positive.
- How big is a change? **From -10^9 to 10^9.** Negative, zero and positive are all allowed.
- Can a round cover 1 tailor? **Yes,** when `l = r`. It can also cover all of them, `l = 1, r = n`.

### Questions about the output

- How big can a final pay get? **About `10^9 + 10^5 · 10^9 ≈ 10^14`,** if every round gives the same tailor 10^9. And as low as about `-10^14` with cuts. That needs a **64-bit type**: `long long` in C++, `long` in Java. Even 10^9 plus 2 raises of 10^9 is `3 · 10^9`, more than an `int` holds (about `2.1 · 10^9`).
- Can the answer be negative? **Yes,** when cuts push everyone below 0.
- Can several outputs be right? **No.** The tie rule picks the tailor.

Short questions, but each one changes the code: the 64-bit type, the starting value of the best, adding `a[i]`, and the comparison operator.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** pays `300 200 500 400 100`, rounds `(1, 3, 150)`, `(2, 5, -50)`, `(4, 5, 200)` → `600 3`.

**Why this example?** It has a raise, a cut, and 2 rounds that overlap. Best of all, the tailors with the largest total raise (tailors 4 and 5, +150 each) are **not** the winners. A solution that forgets the starting pay fails here.

**Example 2:** pays `10 20 10 20`, rounds `(1, 1, 10)`, `(3, 4, -5)` → `20 1`.

**Why this example?** Tailors 1 and 2 end at the same pay, 20. The answer must be tailor 1, the smaller number. A solution that replaces the best on `>=` prints `20 2`.

**Example 3:** pays `5 3 4`, rounds `(1, 3, -10)`, `(2, 2, -1)` → `-5 1`.

**Why this example?** Every final pay is negative: `-5, -8, -6`. A solution that starts its best at 0 never finds a pay above 0, and prints `0 0`, a pay no tailor has.

Let's start from tailor 1 on Example 1 and apply the rounds by hand:

- Start: `300 200 500 400 100`.
- Round `(1, 3, 150)`: tailors 1, 2, 3 get 150 → `450 350 650 400 100`.
- Round `(2, 5, -50)`: tailors 2 to 5 lose 50 → `450 300 600 350 50`.
- Round `(4, 5, 200)`: tailors 4 and 5 get 200 → `450 300 600 550 250`.

Then scan from tailor 1: 450 is the best so far; 300 is not higher; 600 is higher, so tailor 3; 550 and 250 are not higher. We print `600 3`. That is the brute force in words.

Observations:

- **A round changes the pays only at 2 edges.** Walking from tailor to tailor, the total raise goes up by `x` at tailor `l` and goes back down by `x` at tailor `r + 1`.
- **The raises and the starting pays are independent.** We can work out each tailor's total raise first, and add `a[i]` at the end.
- **We need every final pay once,** so 1 pass over the tailors after all rounds is fine.
- **The maximum must start from a real pay,** or from something below every possible pay. 0 is neither, because pays can be negative.

### Brute force

The plain way applies each round tailor by tailor.

```
pay = a
for each round (l, r, x):
    for i = l to r:
        pay[i] = pay[i] + x
best = pay[1], who = 1
for i = 2 to n:
    if pay[i] > best: best = pay[i], who = i
print best, who
```

This is clearly correct. The inner loop costs `r - l + 1` additions, up to `n`. With `q` rounds that is up to `n · q`, and at the limits `10^5 · 10^5 = 10^10` additions. C++ manages about `10^9` simple steps per second, so that is around 10 seconds against a limit of 1 second. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** The final scan is not the slow part; it is 1 pass of `n`. All the cost is in the range updates. So the fix is to make each update O(1), and keep the scan as it is.

### Optimal

Let's use the edge observation. Keep a difference array `d` of `n + 2` zeros. For a round `(l, r, x)`:

```
d[l]     += x     // from tailor l on, the raise is x higher
d[r + 1] -= x     // from tailor r + 1 on, it is x lower again
```

Then the total raise of tailor `i` is the running total `run = d[1] + d[2] + ... + d[i]`, and the final pay is:

```
pay(i) = a[i] + run
```

Why does the running total give the raise? A round's `+x` enters the running total at tailor `l` and stays. Its `-x` enters at tailor `r + 1` and cancels it. So the round adds `x` to tailors `l..r` and nothing elsewhere. Every round works this way on its own, and their effects add up.

There is a second, equally good way to bring in the starting pays: **put them into `d` too**. Set `d[i] = a[i] - a[i - 1]` (with `a[0] = 0`) before the rounds. Then the running total of `d` is `a[i]` plus the raises, directly. Both ways give the same numbers. We keep `a[i] + run` because it is harder to get wrong: the starting pays never mix with the round updates.

Why `d[r + 1]` and not `d[r]`? Because tailor `r` is still inside the round. The first tailor outside it is `r + 1`. And why `n + 2` boxes? A round with `r = n` writes `d[n + 1]`, so the boxes `d[0]` to `d[n + 1]` must exist.

Now the maximum. We walk `i` from 1 to `n`, and keep `best` and `who`. We replace them only when `pay(i) > best`, strictly. That way, when a later tailor only **equals** the best, the earlier one stays, which is the smallest number. And `best` starts below every possible pay: `LLONG_MIN` in C++, `Long.MIN_VALUE` in Java, `None` in Python. Then tailor 1 always replaces it, and from there on `best` is a real pay.

Let's walk Example 1. `n = 5`, so `d[0..6]`.

- Round `(1, 3, 150)`: `d[1] += 150`, `d[4] -= 150`. `d = 0 150 0 0 -150 0 0`.
- Round `(2, 5, -50)`: `d[2] += -50`, `d[6] -= -50`. `d = 0 150 -50 0 -150 0 50`.
- Round `(4, 5, 200)`: `d[4] += 200`, `d[6] -= 200`. `d = 0 150 -50 0 50 0 -150`.

Look at the second round: `x = -50`, so `d[6] -= -50` **adds** 50. The formula does not care about the sign of `x`; there is no special case for cuts.

Now the pass:

- Tailor 1: `run = 150`, pay `300 + 150 = 450`. Higher than the start, so `best = 450`, `who = 1`.
- Tailor 2: `run = 150 - 50 = 100`, pay `200 + 100 = 300`. Not higher.
- Tailor 3: `run = 100 + 0 = 100`, pay `500 + 100 = 600`. Higher, so `best = 600`, `who = 3`.
- Tailor 4: `run = 100 + 50 = 150`, pay `400 + 150 = 550`. Not higher.
- Tailor 5: `run = 150 + 0 = 150`, pay `100 + 150 = 250`. Not higher.

We print `600 3`, the same as by hand. The raises were `150 100 100 150 150`, and the largest raise went to tailors 1, 4 and 5, but none of them won.

**Why is it correct?** For each tailor `i`, `run` after `i` steps is `d[1] + ... + d[i]`, which is the sum of `x` over exactly the rounds with `l ≤ i ≤ r` (a round with `r < i` has added and removed its `x`). So `a[i] + run` is the true final pay. The scan sees every final pay once, in order of tailor number, and replaces only on a strictly higher pay, so it ends with the highest pay and the first tailor who has it.

Now the tempting wrong turns.

The first is to forget `a[i]`. After building the difference array, it is natural to look at `run` and pick the largest. On Example 1 that picks tailor 1 with 150. **But this gives the wrong answer!** The question is about the final pay, and tailor 1 ends at 450 while tailor 3 ends at 600. The lesson: the difference array gives the **changes**; the final values are the starting values plus the changes.

The second is the `int`. Pays up to 10^9 and changes up to 10^9 look like they fit in `int`, and each one alone does. But a pay of 10^9 with 2 raises of 10^9 is `3 · 10^9`. In Java an `int` silently wraps around: `3 · 10^9` becomes `-1294967296`, and the tailor who really earns the most looks like the poorest. In C++ signed overflow is undefined behaviour, which is worse. The lesson: the size of a result is the size of the **sum**, not of one input.

The third is `>=` in the comparison. It finds the same highest pay, but on Example 2 it moves `who` from tailor 1 to tailor 2 when tailor 2 only equals 20. The statement asks for the smallest number. When a problem has a tie rule, the operator is part of the answer.

The fourth is `best = 0`. On Example 1 it changes nothing. On Example 3 no pay reaches 0, so nothing ever replaces it, and the program prints `0 0`. The start of a maximum must be a real value or below every possible value.

**C++: difference array, then 1 pass with the starting pays.**

```cpp
vector<long long> d(n + 2, 0);
for (int j = 0; j < q; j++) {
    int l, r;
    long long x;
    cin >> l >> r >> x;
    d[l] += x;
    d[r + 1] -= x;
}
long long best = LLONG_MIN, run = 0;
int who = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    long long pay = a[i] + run;
    if (pay > best) { best = pay; who = i; }
}
cout << best << " " << who << "\n";
```

`a` is a `vector<long long>` too, so `a[i] + run` is a 64-bit addition.

**Java: the same with `long`.**

```java
long[] d = new long[n + 2];
for (int j = 0; j < q; j++) {
    int l = in.nextInt(), r = in.nextInt();
    long x = in.nextLong();
    d[l] += x;
    d[r + 1] -= x;
}
long best = Long.MIN_VALUE, run = 0;
int who = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    long pay = a[i] + run;
    if (pay > best) { best = pay; who = i; }
}
System.out.println(best + " " + who);
```

In Java, `a` is a `long[]` read with `in.nextLong()`. If `a` were an `int[]`, `a[i] + run` would still be computed in `long`, because `run` is a `long`; but `d` and `run` must be `long` for sure.

## Writing The Solution

If the walk-through is clear, this part is short. Sanity checks first:

- Does `d` have `n + 2` boxes, and is the minus at `d[r + 1]`?
- Are `d`, `run`, `a` and the pay all 64-bit?
- Is the final pay `a[i] + run`, with the starting pay included?
- Does `best` start below every possible pay, not at 0?
- Is the comparison `>`, so ties keep the smallest tailor number?
- Is the printed tailor number 1-based?

[[code-tabs]]

All 5 programs read the pays, do 2 writes per round, then make 1 pass that adds the running total to each starting pay and keeps the highest. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so pays near 10^14 are safe. Java reads with the `In` reader, because 3 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 rounds become 6 writes, and the pass find the top pay.

[[visual:hike-dry-run]]

After the rounds, `d` is `0 150 -50 0 50 0 -150`. The running total gives the raises 150, 100, 100, 150, 150. With the starting pays they become 450, 300, 600, 550, 250, and the best is replaced 2 times: at tailor 1 and at tailor 3.

**Time complexity:** O(n + q). Each round costs 2 writes, and the pass costs `n` steps. At the limits that is about `3 · 10^5` steps, against `10^10` for applying rounds tailor by tailor.

**Space complexity:** O(n) for `a` and `d`.

Interesting observations:

- **The difference array gives changes, not values.** Add the starting values back, either at the end (`a[i] + run`) or at the start (`d[i] = a[i] - a[i - 1]`).
- **A negative `x` needs no special case.** `d[r + 1] -= x` with a negative `x` adds, which is exactly right.
- **64 bits are needed for the sum,** even when every input fits in 32 bits.
- **A maximum needs 2 decisions:** where it starts, and which operator replaces it.
- **The winner is not the one with the largest raise.** Changes and final values are different questions.

How we tested it:

- The brute force, applying rounds tailor by tailor, checked every small test.
- Tests where the largest raise goes to a small pay catch a solution that forgets `a[i]`.
- Tests with pays and raises of 10^9 that add up past 2^31 catch `int`.
- Symmetric tests, where the same top pay appears at 2 places, catch `>=`.
- Tests with only cuts, where every final pay is negative, catch `best = 0`.
- 1-tailor tests with 55000 rounds give the largest final pay, about 5.5 · 10^13, and a final pay far below 0.

Common mistakes:

- Picking the largest raise instead of the largest final pay.
- Keeping `d`, the running total or the pay in `int`.
- Using `>=` and printing the last tailor on a tie.
- Starting the best at 0 when pays can be negative.
- Writing `d[r] -= x`, or making `d` 1 box too small.

Related problems in this chapter: `bus-route-boarding` (the same range update from 0, printing every value), `festival-lights-on` (the same difference array, where each range toggles instead of adds), and `updates-then-range-queries` (range updates first, then range sums of the final array).

Interview follow-ups:

- **What if the owner wants the top 3 tailors?** Build the final pays the same way, then keep the 3 best in one pass, or sort the pairs (pay, number) in O(n log n).
- **What if the owner also wants the lowest pay?** Keep a second running minimum in the same pass.
- **What if a round can be "multiply the pay by 2"?** Addition and multiplication do not mix in a difference array. That needs a lazy segment tree, much later in the course.
- **What if you must answer "who is the best paid right now?" after every round?** Each answer would need a fresh pass, O(n · q). A segment tree with range add and range maximum answers each round in O(log n).
- **What if `n` is up to 10^9 and only a few tailors have different starting pays?** Store the change points of the rounds and of the pays in a sorted map and sweep them.

**Revision card:** `d[l] += x`, `d[r + 1] -= x` with `n + 2` boxes; pass: `run += d[i]`, `pay = a[i] + run`; 64-bit; best starts below everything; replace only on `>`; O(n + q).

**The difference array tells you how much each value changed; the answer still needs where each value started, a type big enough for the sum, and an operator that knows the tie rule.**
