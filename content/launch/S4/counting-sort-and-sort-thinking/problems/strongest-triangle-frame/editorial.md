## Problem

**Given `n` stick lengths and `q` customers, customer `k` may only use sticks of length at most `x[k]`. For each customer, print the largest perimeter of a triangle with an area above 0 made from 3 different sticks, or 0 if there is none.**

```
Input:
6 4
13 2 6 20 3 5
12 5 20 1

Output:
14
0
14
0
```

Sorted, the sticks are `2 3 5 6 13 20`. The limit 12 lets in `2 3 5 6`, and `3 5 6` is a frame because `3 + 5 = 8 > 6`: perimeter 14. The limit 5 lets in `2 3 5`, and `2 + 3 = 5` lies flat: 0. The limit 20 lets in every stick, but the 2 new ones do not make a frame with anything better, so 14 again. The limit 1 lets in nothing: 0.

## Understand The Problem

Let's not jump to code. A short statement can still hide 3 separate ideas, and each one has its own trap. So let's pull them apart.

- **The frame rule.** 3 sticks with lengths `p ≤ r ≤ s` make a triangle with an area above 0 **exactly when `p + r > s`**. The other 2 checks, `p + s > r` and `r + s > p`, are automatic once `s` is the longest. When `p + r = s`, the 3 sticks lie flat along 1 line: that is not a frame. **The `>` is strict, and that is important.**
- **The goal.** Among all frames, the one with the **largest perimeter** `p + r + s`. Not the most frames, not the longest single side: the total.
- **The limit.** Customer `k` only accepts sticks of length **at most** `x[k]`. A stick exactly `x[k]` long fits. Every customer chooses from all `n` sticks again, because nobody takes sticks away.

**Why is 1 check enough?** A triangle needs every side to be shorter than the other 2 together. With `p ≤ r ≤ s`, the check for side `p` is `r + s > p`, and that is always true, because `s ≥ p` and `r ≥ 1`. The check for side `r` is `p + s > r`, also always true, because `s ≥ r` and `p ≥ 1`. Only the check for the longest side can fail. So once the 3 sticks are in sorted order, 1 comparison decides everything. This is the first gift of sorting in this problem: it tells us which of the 3 checks is the real one. Before sorting we would need all 3.

The answer for a customer depends only on **which sticks fit**. The order of the sticks in the input means nothing, and the order of the customers matters only for the order of the output lines.

> **Note:** In an interview, say the triangle rule out loud and ask "does a flat triangle count?" before you write a line. Half the wrong answers on this kind of problem come from `>=` where `>` was meant, and the other half from not asking.

The shape of the solution, before we know it:

```
read n, q, the sticks and the limits -> prepare something -> answer each customer fast -> print q lines in input order
```

### Questions about the input

- How many sticks? **From 1 to 10^5.** With fewer than 3 sticks no frame exists at all.
- How many customers? **From 1 to 10^5.**
- How long is a stick? **From 1 to 10^9 mm.** Never 0, never negative.
- Can 2 sticks have the same length? **Yes.** They are still 2 different sticks, so `7 7 7` is a fine frame.
- Can 2 customers have the same limit? **Yes.** Each gets their own line, with the same answer.
- Are the sticks or the limits sorted? **No.** Any order.

### Questions about the output

- How many lines? **Exactly `q`, in the order the customers come in the input.**
- What if no frame works? **Print 0** for that customer.
- How big can an answer get? 3 sticks of `10^9` give `3 · 10^9`. The largest 32-bit `int` is `2,147,483,647`, about `2.1 · 10^9`. **So the perimeter needs 64 bits:** `long long` in C++, `long` in Java. Even the check `p + r > s` adds 2 lengths, up to `2 · 10^9`, which is already past the `int` limit.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few customers by hand.

**Example 1:** Sample 1, sticks `13 2 6 20 3 5`, limits `12 5 20 1` → `14 0 14 0`.

**Why this example?** It has a flat triple (`2 3 5`), a customer who sees no stick at all (limit 1), a limit that is not a stick length (12), and a customer (limit 20) whose 3 longest sticks fail while 3 shorter ones work. Most traps of this problem sit in these 6 numbers.

**Example 2:** sticks `1000000000 999999999 1000000000`, limits `1000000000 999999999` → `2999999999 0`.

**Why this example?** The smallest input that breaks a 32-bit `int`. In `int`, even `10^9 + 999999999` wraps around to a negative number, so the check fails and the program prints 0.

**Example 3:** sticks `5 5 5 1 1`, limits `1 5 3` → `0 15 0`.

**Why this example?** Equal lengths. `5 5 5` is a fine frame, and the short sticks do not help: `1 + 1 > 5` is false, and `1 + 5 > 5` gives only `1 5 5` with perimeter 11. It also shows 2 customers with the same answer for different reasons.

**Example 4:** sticks `1 2 3 5 8`, limit `8` → `0`.

**Why this example?** Every sorted neighbour triple lies flat: `1 + 2 = 3`, `2 + 3 = 5`, `3 + 5 = 8`. Any solution that uses `>=` prints 16 here. It is the Fibonacci pattern, and we will meet it again below.

Let's start from the beginning and answer Example 1 by hand, the slow and honest way. First, sort the sticks: `2 3 5 6 13 20`.

**Customer 1, limit 12.** The sticks that fit are `2 3 5 6`. Try every 3 of them, with the sides in sorted order:

- `2 3 5`: `2 + 3 = 5`, not `> 5`. Flat, no frame.
- `2 3 6`: `5 > 6`? No.
- `2 5 6`: `7 > 6`. Yes, perimeter 13.
- `3 5 6`: `8 > 6`. Yes, perimeter 14.

The best is 14.

**Customer 2, limit 5.** Only `2 3 5` fit, and they lie flat. The answer is 0.

**Customer 3, limit 20.** All 6 sticks fit. There are 20 triples. The ones with 20 as the longest side need `p + r > 20` from the other sticks, and the best pair below 20 is `6 + 13 = 19`. Not enough. With 13 as the longest side the best pair is `5 + 6 = 11 < 13`. With 6 as the longest side, `3 + 5 = 8 > 6` works: 14. So the answer is 14 again.

**Customer 4, limit 1.** No stick fits. The answer is 0.

Notice how we checked customer 3. We did not try all 20 triples. For each choice of the longest side, we only tried the **2 longest sticks below it**, and stopped there. That shortcut is the whole problem, so let's make sure it is right.

Observations:

- **Fix the longest side `s = a[i]` (sorted).** The other 2 sides come from the sticks below it, `a[0..i-1]`. To pass `p + r > s` we want `p + r` as large as possible, and to get the largest perimeter we also want `p + r` as large as possible. Both wishes point to the same pair: **the 2 largest sticks below `a[i]`, which are `a[i - 2]` and `a[i - 1]`**.
- **So if `a[i - 2] + a[i - 1] > a[i]` fails, no frame at all has `a[i]` as its longest side.** Any other pair below is at most as large. And if it holds, `a[i - 2] + a[i - 1] + a[i]` is the best frame with that longest side.
- **The neighbour perimeters grow with `i`.** `a[i - 2] + a[i - 1] + a[i]` is a sum of 3 values that each do not shrink as `i` grows. So among the valid neighbour triples, the one with the largest `i` has the largest perimeter.
- **The sticks that fit under `x` are a prefix of the sorted list.** If `a[j] ≤ x`, every stick before `a[j]` is also `≤ x`. So each customer asks: "in the first `m` sorted sticks, which is the last valid neighbour triple?"
- **A larger limit only adds sticks.** The prefix for a bigger `x` contains the prefix for a smaller `x`, so the answer never goes down as `x` grows.

With these, the problem is **sort first, then look only at neighbours**, exactly the move the lesson promised.

**A wrong turn first.** "The biggest frame must use the biggest sticks", so for each customer take the 3 longest sticks that fit, check them, and print 0 if they fail. On Example 1, customer 3 (limit 20), the 3 longest are `6 13 20`, and `6 + 13 = 19 < 20`. The program prints 0. **But this gives the wrong answer!** The answer is 14, from `3 5 6`. A very long stick can be useless: nothing is long enough to pair with it. **Lesson: when the top candidate fails, step down 1 stick and try again. The check is about neighbours, and you may need to walk down several of them.**

**A second wrong turn.** Someone remembers the triangle rule as `p + r ≥ s`. On Example 4 the triple `3 5 8` passes and the program prints 16. **But this gives the wrong answer!** `3 + 5 = 8` means the 3 sticks lie on 1 line with area 0: no frame. **Lesson: write the rule with the strict sign, and keep a test where the best neighbour triple is exactly flat.**

**A third wrong turn.** Someone writes everything in `int`, because 1 length `≤ 10^9` fits. On Example 2 the check computes `10^9 + 999999999`, which wraps to a negative number in a 32-bit `int`, the check fails, and the program prints 0. **But this gives the wrong answer!** **Lesson: when you add values that are each near `10^9`, the sum needs 64 bits, even in a comparison.**

### Brute force

The plain way follows the story: for each customer, collect the sticks that fit and find the best frame among them.

```
for each customer (limit x):
    s = the sticks with length <= x, sorted
    best = 0
    for i = len(s) - 1 down to 2:
        if s[i - 2] + s[i - 1] > s[i]:
            best = s[i - 2] + s[i - 1] + s[i]
            stop
    print best
```

It already uses the neighbour idea, and scanning from the top lets it stop at the first valid triple. It is correct. Our checker (`brute.py`) is even plainer: it tries every 3 sticks that fit, which is O(m^3) per customer and fine only for tiny tests.

How slow is the sorting version? Each customer copies up to `n` sticks and sorts them: about `n log n` steps. For `n = q = 10^5` that is `10^5 · 10^5 · 17 ≈ 1.7 · 10^11` steps. The C++ version runs for more than 10 seconds on our largest tests against a 1 second limit.

Where is the waste? Every customer sorts **the same sticks** again, and checks **the same neighbour triples** again. The sorted order does not depend on the customer at all. Only "how far up the list do I go" changes.

### Optimal

Do the shared work once.

**Step 1: sort the sticks.** Now every customer's sticks are a prefix `a[0..m-1]`, where `m` is the number of sticks `≤ x`.

**Step 2: sort the customers by limit, and remember who is who.** Keep each customer as a pair `(x, index)`. After sorting the pairs, we meet the customers from the smallest limit to the largest, and the index tells us which output line each answer belongs to. This is the `(value, index)` trick from the lesson.

**Step 3: walk 1 pointer up the sticks.** Keep `j`, the number of sticks taken so far, and `best`, the largest valid perimeter among them. For each customer in sorted order, while `a[j] ≤ x`, take stick `a[j]`: if `j ≥ 2` and `a[j - 2] + a[j - 1] > a[j]`, set `best = a[j - 2] + a[j - 1] + a[j]`. Then move `j` up by 1. When no more sticks fit, `best` is this customer's answer: store it at `ans[index]`.

```
sort a
sort the pairs (x, index)
j = 0, best = 0
for each (x, index) in sorted order:
    while j < n and a[j] <= x:
        if j >= 2 and a[j - 2] + a[j - 1] > a[j]:
            best = a[j - 2] + a[j - 1] + a[j]
        j += 1
    ans[index] = best
print ans[0..q-1], 1 per line
```

Why can we just overwrite `best` instead of taking a maximum? Because of the third observation: the neighbour perimeters grow with `j`, so a newer valid triple is never smaller than an older one. Taking `max(best, ...)` would also be right and costs nothing; overwriting just says the observation out loud.

Let's walk Example 1. Sorted sticks `2 3 5 6 13 20`. Sorted customers: `(1, 3) (5, 1) (12, 0) (20, 2)` as (limit, index).

| customer | limit | sticks taken | new triple checked | best | answer stored |
|---|---|---|---|---|---|
| 4 | 1 | none | - | 0 | ans[3] = 0 |
| 2 | 5 | 2, 3, 5 | 2 3 5: 5 > 5? no | 0 | ans[1] = 0 |
| 1 | 12 | 6 | 3 5 6: 8 > 6, yes | 14 | ans[0] = 14 |
| 3 | 20 | 13, 20 | 5 6 13: no; 6 13 20: no | 14 | ans[2] = 14 |

Printed in input order: `14 0 14 0`. Each stick was taken once, each neighbour triple was checked once, and each customer cost O(1) after the sort.

**C++.**

```cpp
sort(a.begin(), a.end());
vector<pair<long long, int>> qs(q);   // (limit, customer index)
for (int k = 0; k < q; k++) {
    cin >> qs[k].first;
    qs[k].second = k;
}
sort(qs.begin(), qs.end());
long long best = 0;
int j = 0;
for (auto &[x, k] : qs) {
    while (j < n && a[j] <= x) {
        if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
        j++;
    }
    ans[k] = best;
}
```

`a` is a `vector<long long>`, so `a[j - 2] + a[j - 1]` is computed in 64 bits. The pairs sort by limit first, and equal limits by index, which does not matter here because equal limits get equal answers.

**Java.**

```java
Arrays.sort(a);
long[] qs = new long[q];
for (int k = 0; k < q; k++) qs[k] = in.nextLong() * q + k;   // limit * q + index
Arrays.sort(qs);
long best = 0;
int j = 0;
for (long code : qs) {
    long x = code / q;
    int k = (int) (code % q);
    while (j < n && a[j] <= x) {
        if (j >= 2 && a[j - 2] + a[j - 1] > a[j]) best = a[j - 2] + a[j - 1] + a[j];
        j++;
    }
    ans[k] = best;
}
```

Java has no handy pair type, and sorting `Integer[]` or objects with a comparator is slower because of boxing. So we pack each customer into 1 `long`: `limit * q + index`. Since `index < q`, sorting these numbers sorts by limit first and index second, and `code / q` and `code % q` unpack them. The largest code is about `10^9 · 10^5 = 10^14`, far below the `long` limit of about `9.2 · 10^18`.

**Why is it correct?** Take any customer with limit `x`, and let `m` be the number of sticks `≤ x`. When we store their answer, `j = m`, so we have taken exactly the sticks `a[0..m-1]`. Any frame inside this prefix has some longest side `a[i]` with `i < m`, and by the first 2 observations its perimeter is at most the neighbour triple at `i`, which is valid. We checked every neighbour triple with `i < m`, and `best` holds the largest valid one. So `best` is at least every frame's perimeter, and it is itself a real frame. If no neighbour triple is valid, no frame exists, and `best` is still 0.

**A surprise: invalid stretches are short.** Suppose the neighbour triples at `i`, `i + 1`, `i + 2`, ... all fail. Then `a[i] ≥ a[i - 1] + a[i - 2]`, `a[i + 1] ≥ a[i] + a[i - 1]`, and so on: the lengths grow at least like the Fibonacci numbers. The Fibonacci numbers pass `10^9` after about 45 terms. So with lengths `≤ 10^9`, **at most about 45 neighbour triples in a row can fail**. This gives a second fast solution: for each customer, find `m` with a binary search and walk down from `m - 1` until a triple works, at most about 45 steps. We use the sweep because it needs only sorting, but the Fibonacci bound is a good thing to mention in an interview.

**Complexity boxes.** The brute force is O(q · n log n). Can we do better? O(n log n + q log q) means "sort once, then O(1) per item", and that is what the sweep is. We cannot avoid sorting the sticks in general, because the answer depends on their order by length, and reading `n + q` numbers is O(n + q) anyway.

## Writing The Solution

If the observations and the table are clear, the code is short. Sanity checks first:

- Are the sticks sorted from shortest to longest before the walk?
- Does each customer keep their original index, so the answers come out in input order?
- Is the loop condition `a[j] <= x`, so a stick exactly `x` long fits?
- Is the triangle check `a[j - 2] + a[j - 1] > a[j]`, strict, and only when `j >= 2`?
- Are the lengths, the sum in the check and `best` all 64-bit?
- Is `best` kept between customers, not reset to 0 for each one?
- Is the output built in 1 string and printed once?

**About the input size.** The largest tests have `10^5` sticks and `10^5` customers, about 800 KB of input and 500 KB of output. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class, and both collect the output before printing.

**Test it against the brute force.** A small loop that makes random tests with up to 10 sticks and lengths up to 10, runs the fast code and the plain "try every 3" checker, and stops at the first difference finds most bugs here in seconds. With short lengths, flat triples like `2 3 5` show up often, so `>=` is caught at once, and so is the "3 longest only" shortcut. It will not catch `int` overflow, because small lengths give small sums: that needs a test with lengths near `10^9` on purpose, which is why the hidden tests have several.

[[code-tabs]]

The C++ and Java code match line by line: read and sort the sticks, read and sort the customers with their indexes, walk 1 pointer, store each answer at its index, print. The Python version sorts the customer indexes with `key=lambda k: xs[k]`, which keeps equal limits in input order. The C version packs each customer into a `long long` like Java and uses `qsort`. In JavaScript every length and perimeter is below `2^53`, so plain numbers are exact, and a `Float64Array` sorts by number value without a comparator.

## Testing / Reflection

Let's run the code on Sample 1. We watch the pointer take sticks one by one, and each customer read the current best.

[[visual:tempo-frame-dry-run]]

The customers come in limit order 1, 5, 12, 20. Sticks 2, 3 and 5 join for the limit 5 and lie flat, stick 6 joins for the limit 12 and makes `3 5 6` with 14, and sticks 13 and 20 join for the limit 20 without making a better frame. The answers go to their original lines: `14 0 14 0`.

**Time complexity:** O(n log n) to sort the sticks, O(q log q) to sort the customers, and O(n + q) for the walk, because the pointer only moves forward. In total O(n log n + q log q). For `n = q = 10^5` that is a few million steps, against about `1.7 · 10^11` for sorting again per customer.

**Space complexity:** O(n + q) for the sorted sticks, the customer pairs and the answers.

Interesting observations:

- **Sorting turned "any 3 sticks" into "3 neighbours".** Without sorting, a stick's best partners could be anywhere. After sorting, they are the 2 sticks right below it.
- **A limit "at most x" on a sorted list is a prefix.** That is why 1 forward pointer serves every customer.
- **Sorting the questions is also sorting.** The answers needed positions, so we sorted `(x, index)` pairs. The same move solves many "answer each query" problems offline.
- **The best is not at the top.** A few huge sticks can block the top of the list, and the answer comes from lower down.
- **Failing stretches force Fibonacci growth.** That bounds them by about 45 when lengths are `≤ 10^9`.

**What if the limits were not sorted?** The sweep only works because the pointer never moves back. If we answered the customers in input order, a small limit after a large one would need the pointer to go down again, and `best` would hold a frame that no longer fits. Sorting the customers is what makes "only add, never remove" true. When the questions cannot be reordered, the prefix table `best[m]` with a binary search is the way out.

How we tested it:

- The brute force, trying every 3 sticks, checked all small tests.
- Flat neighbour triples (`1 2 3 5 8`, and random `p, r, p + r` groups) catch `>=`.
- A few long sticks that grow like a chain above many short ones catch "only the 3 longest".
- Lengths near `10^9`, a frame of exactly `2147483649` and frames of `3 · 10^9` catch `int`.
- Limits equal to a stick length, and 1 above or 1 below, catch `<` instead of `<=`.
- `10^5` sticks with `10^5` customers whose limits let every stick in catch sorting again per customer.

Common mistakes:

- Checking `p + r >= s` and counting flat triples.
- Trying only the 3 longest sticks that fit.
- Using `int` for the lengths, the sum in the check, or the perimeter.
- Printing the answers in sorted-limit order instead of input order.
- Resetting `best` for every customer, or moving the pointer back.

Related problems in this chapter: `unique-jersey-increments` (sort, then a running value decides each element), `meeting-point-on-road` (sort, then the median position answers the question) and `k-lightest-parcels-positions` (the `(value, index)` sort when the answer needs positions).

Interview follow-ups:

- **What if there are no customers, just "the largest frame from all sticks"?** Sort, and scan the neighbour triples from the top down; the first valid one is the answer. O(n log n).
- **What if the customers come online, 1 at a time, and you must answer each before reading the next?** Precompute `best[m]` for every prefix length `m`, then find `m` with a binary search (`upper_bound`) per customer. O(log n) each.
- **What if the frame must have 4 sides?** A polygon exists exactly when the longest side is shorter than the sum of the others, so the best quadrilateral with longest side `a[i]` uses the 3 sticks right below it. The same neighbour idea works.
- **What if a customer also needs the frame to have a side of at least `y`?** The longest side is then `a[i] ≥ y`, so only triples with `i` from the first stick `≥ y` count. With the Fibonacci bound you can still answer fast.
- **What if sticks are used up by each customer?** Then the order of customers matters and the problem becomes a simulation with a sorted structure that supports deletion, such as a balanced tree.

**Revision card:** sort the sticks; for `a[i]` as the longest side only `a[i - 2] + a[i - 1] > a[i]` matters (strict); sticks under `x` are a prefix; sort the customers as `(x, index)`, sweep 1 pointer, keep `best`; 64-bit; O(n log n + q log q).

**When a choice of 3 looks like it needs every triple, sort first and ask which neighbours can possibly be the best partners.**
