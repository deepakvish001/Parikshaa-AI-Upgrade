## Problem

**There are `n` shelves with `a[1..n]` packets. First `m` vans each add `x` packets to every shelf from `l` to `r`. Then `q` questions each ask for the total number of packets on shelves `l` to `r`. Print each total.**

```
Input:
5 2 2
4 0 7 2 5
1 3 2
2 5 3
2 4
1 5

Output:
22
36
```

The first van adds 2 to shelves 1 to 3, the second adds 3 to shelves 2 to 5. The shelves end at `6, 5, 12, 5, 8`. Shelves 2 to 4 hold `5 + 12 + 5 = 22`, and all 5 shelves hold `6 + 5 + 12 + 5 + 8 = 36`.

## Understand The Problem

Let's not jump to code. This problem joins 2 ideas from the lesson, and almost every mistake comes from using only 1 of them. So let's name the parts first.

- **The morning stock:** `a[i]`, the packets on shelf `i` before any van comes.
- **The vans, a range update each:** "add `x` to every shelf from `l` to `r`". 1 van can touch up to `n` shelves.
- **The questions, a range sum each:** "how many packets on shelves `l` to `r`?", asked about the stock **after all the vans**.
- **The order is fixed:** every van comes before every question. No van comes between 2 questions. This is the most important sentence in the statement, and the whole solution rests on it.

Here is Sample 1, shelf by shelf:

| shelf | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| a (morning) | 4 | 0 | 7 | 2 | 5 |
| van 1: +2 on 1..3 | +2 | +2 | +2 | | |
| van 2: +3 on 2..5 | | +3 | +3 | +3 | +3 |
| final stock | 6 | 5 | 12 | 5 | 8 |

The question "shelves 2 to 4" adds the last row from shelf 2 to shelf 4: `5 + 12 + 5 = 22`. It does **not** add the morning row (`0 + 7 + 2 = 9`), because the auditor comes after the vans.

> **Note:** In an interview, the first thing to ask about a problem with updates and questions is "can they be mixed?". If all updates come first, 2 prefix tricks are enough. If an update can come between 2 questions, you need a different tool (a Fenwick tree or a segment tree). The same task, with 1 rule changed, is a different problem.

The shape of the solution, before we know it:

```
read n, m, q and a[1..n] -> record m vans -> build something in O(n) -> answer each (l, r) in O(1) -> print q lines
```

### Questions about the input

- How many shelves? **From 1 to 2 · 10^5.**
- How many vans? **From 1 to 2 · 10^5.** Each van covers at least 1 shelf.
- How many questions? **From 1 to 2 · 10^5.**
- How big is the morning stock? **From 0 to 10^9 packets per shelf.** A shelf can start empty.
- How big is a van? **From 1 to 10^4 packets per shelf.** A van never takes packets away.
- Can 2 vans cover the same shelves? **Yes.** They can be equal, overlap, touch or be far apart. Every van adds on top of the others.
- Can a van end at the last shelf? **Yes,** `r = n` is allowed. Keep that in mind for the difference array.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- Can an answer be 0? **Yes,** when the shelves of a question start empty and no van reaches them.
- How big can an answer get? 1 shelf can end with `10^9 + 2 · 10^5 · 10^4 = 3 · 10^9` packets. That alone is already above `2,147,483,647`, the largest `int`. A question over all `2 · 10^5` shelves can reach `6 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand first.

**Example 1:** Sample 1, `a = 4 0 7 2 5`, vans `(1, 3, 2)` and `(2, 5, 3)`, questions `(2, 4)` and `(1, 5)` → `22` and `36`.

**Why this example?** The 2 vans overlap on shelves 2 and 3, so those shelves get both. Shelf 1 gets only the first van and shelves 4 and 5 only the second. A question in the middle and a question over the whole row check both ends of the prefix sum.

**Example 2:** Sample 2, `a = 1 1 1 1`, vans `(4, 4, 5)`, `(1, 4, 1)`, `(2, 3, 10)`, questions `(4, 4)`, `(1, 1)`, `(1, 4)` → `7`, `2`, `33`.

**Why this example?** 2 vans end at shelf `n = 4`. In a difference array a van that ends at `r` writes to `d[r + 1]`, and here that is `d[5]`, 1 place past the last shelf. If the array has only `n + 1` slots, this write goes out of bounds. The questions of 1 shelf check `l = r`.

**Example 3:** Sample 3, `a = 0 0 0`, vans `(2, 2, 4)` twice and `(1, 3, 1)`, questions `(1, 3)` and `(2, 3)` → `11` and `10`.

**Why this example?** The same van comes twice, so its effect must be added twice, and a van of 1 shelf (`l = r`) writes `d[l]` and `d[l + 1]` right next to each other. The shelves start empty, so a solution that ignores the vans prints `0` and `0`.

Let's do Example 1 by hand, from the start. First the vans, applied one shelf at a time:

- Morning: `4, 0, 7, 2, 5`.
- Van `(1, 3, 2)`: shelves 1, 2, 3 grow by 2: `6, 2, 9, 2, 5`.
- Van `(2, 5, 3)`: shelves 2, 3, 4, 5 grow by 3: `6, 5, 12, 5, 8`.

Then the questions, by adding the final stock:

- `(2, 4)`: `5 + 12 + 5 = 22`.
- `(1, 5)`: `6 + 5 + 12 + 5 + 8 = 36`.

Observations:

- **The questions only see the final stock.** Once the last van has left, the history does not matter. Only the 5 final numbers do.
- **So the work splits into 2 layers.** Layer 1: turn the morning stock and the vans into the final stock. Layer 2: answer range sums over the final stock.
- **Layer 2 is the classic prefix sum.** Build `pre[i] = fin[1] + ... + fin[i]` once, then every question is `pre[r] - pre[l - 1]`.
- **Layer 1 is the classic difference array.** Each van is a range update, and we do not need any shelf's value until all vans are in. That is exactly when a difference array shines.

**A wrong turn first.** The questions are range sums, so the hand writes a prefix sum over `a` and answers `pre[r] - pre[l - 1]` at once. On Example 1, question `(2, 4)`, that gives `0 + 7 + 2 = 9`. **But this gives the wrong answer!** The answer is 22. The vans were read and then forgotten. **Lesson: a prefix sum answers questions about the array it was built on. Build it on the array the question is about, here the stock after the vans.**

**A second wrong turn.** Now the hand remembers the lesson's difference array: `d[l] += x`, `d[r + 1] -= x`. It also knows that range sums come from prefix sums. So it takes 1 prefix sum of `d` and adds `d[l] + ... + d[r]` to the morning total of the range. On Example 1, the van part of `d` is `d[1] = 2`, `d[2] = 3`, `d[3] = 0`, `d[4] = -2`, `d[5] = 0`, so for `(2, 4)` it adds `3 + 0 - 2 = 1` and prints `9 + 1 = 10`. **But this gives the wrong answer!** `d[l] + ... + d[r]` is not "the packets added to shelves `l..r`". 1 prefix sum of `d` gives `add[i]`, the packets added to **1** shelf `i`. So `d[l] + ... + d[r] = add[r] - add[l - 1]`: the difference between 2 shelves. To get the packets added to **all** the shelves `l..r` you need a sum of `add`, which is a second prefix sum on top of the first. **Lesson: the difference array needs 1 prefix pass to become values. A range sum of those values needs 1 more pass. Count the layers.**

### Brute force

The plain way follows the story: apply every van to its shelves, then add up every question.

```
stock = a
for each van (l, r, x):
    for i = l .. r: stock[i] += x
for each question (l, r):
    total = 0
    for i = l .. r: total += stock[i]
    print total
```

It is clearly correct: after the first loop, `stock` is the final stock, and the second loop adds exactly the shelves `l` to `r`. With 64-bit `stock` and `total` it never overflows.

How slow is it? Each van and each question can walk up to `n` shelves. At the limits that is `(m + q) · n = 4 · 10^5 · 2 · 10^5 = 8 · 10^10` steps. Even our largest tests, which have to fit in 900 KB, hold `5 · 10^4` vans and questions that each cover almost all `2 · 10^5` shelves: about `10^10` steps. The Java version takes more than 8 seconds against a 2 second limit. It is a fine checker for small tests.

Where is the waste? A van of length `L` costs `L` steps, but it only changes the picture at 2 places: where it starts and where it stops. And a question of length `L` costs `L` steps, but a prefix sum can answer it from 2 numbers. Both loops do work that the lesson's 2 tricks do in O(1).

### Optimal

Do each layer once, in the order the input gives us.

**Step 1: record each van in O(1).** Make `d` of size `n + 2`, all 0. For a van `(l, r, x)`:

```
d[l]     += x     the extra x starts at shelf l
d[r + 1] -= x     and stops after shelf r
```

The size is `n + 2` because shelves go from 1 to `n` and a van with `r = n` writes `d[n + 1]`. That slot is never read as a shelf, it only keeps the code free of an `if`.

**Step 2: 1 pass over the shelves.** Keep a running sum `add` of `d`. At shelf `i`, `add = d[1] + ... + d[i]`, which is the total `x` of all vans that cover shelf `i`. Then:

```
add    += d[i]
fin[i]  = a[i] + add
pre[i]  = pre[i - 1] + fin[i]
```

Here the 2 layers meet: the running sum of `d` makes the final stock (layer 1), and the running sum of `fin` makes the prefix array for the questions (layer 2). Both are prefix sums. The first is the prefix sum of a difference array, the second is the prefix sum of the values.

**Step 3: each question in O(1).**

```
answer(l, r) = pre[r] - pre[l - 1]
```

Let's walk Example 1. The vans write:

- Van `(1, 3, 2)`: `d[1] += 2`, `d[4] -= 2`.
- Van `(2, 5, 3)`: `d[2] += 3`, `d[6] -= 3`.

Then the pass over the shelves:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | - | 4 | 0 | 7 | 2 | 5 | - |
| d[i] | - | 2 | 3 | 0 | -2 | 0 | -3 |
| add | - | 2 | 5 | 5 | 3 | 3 | - |
| fin[i] | - | 6 | 5 | 12 | 5 | 8 | - |
| pre[i] | 0 | 6 | 11 | 23 | 28 | 36 | - |

- `(2, 4)`: `pre[4] - pre[1] = 28 - 6 = 22`.
- `(1, 5)`: `pre[5] - pre[0] = 36 - 0 = 36`.

Both match the hand run. Notice that `d[6] = -3` is written but never read: the loop stops at shelf 5. It is the "stop" mark of a van that runs to the end of the row.

Example 2 is worth a run too, because 2 vans stop at the last shelf. `a = 1 1 1 1`. Van `(4, 4, 5)` writes `d[4] += 5`, `d[5] -= 5`. Van `(1, 4, 1)` writes `d[1] += 1`, `d[5] -= 1`. Van `(2, 3, 10)` writes `d[2] += 10`, `d[4] -= 10`. So `d[1..5] = 1, 10, 0, -5, -6`. The running sum gives `add = 1, 11, 11, 6`, and `fin = 2, 12, 12, 7`, and `pre = 2, 14, 26, 33`. Question `(4, 4)` is `33 - 26 = 7`, `(1, 1)` is `2 - 0 = 2`, and `(1, 4)` is `33 - 0 = 33`. Look at `d[4] = -5`: it is the start of 1 van (`+5`) and the stop of another (`-10`) on the same shelf. The difference array does not care; it just adds the marks.

**A picture that helps.** Think of each van as a strip of tape laid along the shelves. The difference array writes only the 2 ends of each strip: "+x starts here" and "-x after here". Walking from left to right with `add` is like walking along the row and counting how much tape is above you right now: you add when a strip starts and subtract when it ends. The second running sum, `pre`, is a tally of everything you have walked past. A question cuts a piece out of that tally with 1 subtraction.

> **Note:** Both layers are the same 1-line idea, a running sum, applied twice. The difference array is what makes the first running sum give values instead of totals. If you ever lose track, ask of every array: "is this a mark, a value, or a total?" `d` holds marks, `fin` holds values, `pre` holds totals. A question needs totals.

**C++.**

```cpp
vector<long long> d(n + 2, 0);
// for each van (l, r, x):
d[l] += x;
d[r + 1] -= x;
// after all the vans:
vector<long long> fin(n + 1, 0), pre(n + 1, 0);
long long add = 0;
for (int i = 1; i <= n; i++) {
    add += d[i];
    fin[i] = a[i] + add;
    pre[i] = pre[i - 1] + fin[i];
}
// for each question (l, r):
long long ans = pre[r] - pre[l - 1];
```

Everything is `long long`. `add` alone stays at most `2 · 10^9` and would just fit in an `int`, and `fin` can reach `3 · 10^9`, which does not. `pre` reaches `6 · 10^14`. 64 bits for all of them costs nothing and removes the question.

**Java.**

```java
long[] d = new long[n + 2];
// for each van (l, r, x):
d[l] += x;
d[r + 1] -= x;
// after all the vans:
long[] fin = new long[n + 1], pre = new long[n + 1];
long add = 0;
for (int i = 1; i <= n; i++) {
    add += d[i];
    fin[i] = a[i] + add;
    pre[i] = pre[i - 1] + fin[i];
}
// for each question (l, r):
long ans = pre[r] - pre[l - 1];
```

`new long[n + 2]` starts filled with zeros, so `d`, `fin` and `pre[0]` start right with no extra loop. In Java an `int` overflow does not crash: it wraps around and quietly prints a wrong number, often a negative one.

**Why is it correct?** For a fixed shelf `i`, look at 1 van `(l, r, x)`. It adds `x` to `d[l]` and `-x` to `d[r + 1]`. In `add = d[1] + ... + d[i]`, the `+x` is counted when `l ≤ i`, and the `-x` is counted when `r + 1 ≤ i`. So the van contributes `x` exactly when `l ≤ i ≤ r`, and 0 otherwise. Adding over all vans, `add` at shelf `i` is the total of all the vans that cover shelf `i`, so `fin[i]` is the true final stock. Then `pre[r] - pre[l - 1]` is `fin[l] + ... + fin[r]` by the usual telescoping: the first `l - 1` terms cancel.

**Why the order rule matters so much.** Step 2 reads all of `d` once, from left to right. If a van came after some questions, those questions would have to be answered before the van is in `d`, and the next questions after. We would have to rebuild `fin` and `pre` after every van, which is O(n) per van, as slow as the brute force. The statement promises all the vans come first, so 1 pass is enough. That promise is what the problem is really about.

**Complexity boxes.** The brute force is O((m + q) · n). Each van is now O(1), the pass over the shelves is O(n), and each question is O(1), so O(n + m + q). We cannot do better, because we must at least read all `n + 3m + 2q` numbers.

## Writing The Solution

If the 2 layers and the table are clear, the code is short. Sanity checks first:

- Is `d` of size `n + 2`, so `d[r + 1]` is safe when `r = n`?
- Is every van recorded with 2 writes and no loop?
- Does the pass over the shelves start only after **all** vans are read?
- Is `fin[i] = a[i] + add`, with the morning stock included?
- Is `pre` of size `n + 1` with `pre[0] = 0`, and the answer `pre[r] - pre[l - 1]`, with `l - 1`, not `l`?
- Are `d`, `add`, `fin` and `pre` all 64-bit?
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have `2 · 10^5` shelves and up to `5 · 10^4` vans and questions, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**Test it against the brute force.** A small script that makes random inputs with `n`, `m` and `q` up to 10, runs the fast solution and the brute force, and stops at the first difference catches most slips at once. It finds a missing `a[i]`, a `pre[l]` in place of `pre[l - 1]`, and a "1 layer short" sum within a few tries. It will not find a too small `d` unless some van ends at shelf `n`, so add `r = n` on purpose; our hidden tests do. It will not find the `int` overflow either, because small inputs have small totals. That needs a test with large values on purpose.

**What overflow looks like.** In the test with `10^9` packets on each of `5 · 10^4` shelves and `2 · 10^4` vans of `10^4` over all of them, the question `(1, n)` has the answer `60000000000000`. A Java solution with `int` prints a number that has nothing to do with it, sometimes negative. Nothing crashes and nothing warns.

[[code-tabs]]

The C++ and Java code match step by step: read the morning stock, record each van with 2 writes, build `fin` and `pre` in 1 loop, then answer each question with 1 subtraction. The C version skips the `fin` array and adds `a[i] + add` straight into `pre[i]`, because `fin[i]` is never needed again. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly; our totals stay below `6 · 10^14`, so plain numbers are safe there.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 2 vans write their marks into `d`, then the pass over the shelves turn the marks into the final stock and the prefix totals, and then each question answered with 1 subtraction.

[[visual:shelf-totals-dry-run]]

The vans set `d[1] = 2`, `d[4] = -2`, `d[2] = 3` and `d[6] = -3`. The pass gives the final stock `6, 5, 12, 5, 8` and `pre = 6, 11, 23, 28, 36`. The questions give `28 - 6 = 22` and `36 - 0 = 36`.

**Time complexity:** O(1) per van, O(n) for the pass over the shelves, O(1) per question, so O(n + m + q) in all. For `n = m = q = 2 · 10^5` that is about `6 · 10^5` simple steps, against up to `8 · 10^10` for the brute force.

**Space complexity:** O(n) for `a`, `d`, `fin` and `pre`. Only `pre` is needed for the questions, so `fin` can be skipped, as the C version does.

Interesting observations:

- **A difference array and a prefix sum are 2 ends of 1 tool.** Taking differences turns values into marks; a running sum turns marks back into values. Here we use the running sum twice: once to get values from marks, once to get totals from values.
- **Offline is the key word.** All updates before all questions lets each layer run once. Mix them and the problem changes completely.
- **A van costs 2 writes, whatever its length.** That is why `10^10` steps drop to under `10^6`.
- **The `d[n + 1]` slot is a free safety net.** It is written by vans that end at shelf `n` and never read. 1 extra slot removes an `if` from the hot loop.
- **Each layer can grow the size.** 1 shelf fits in about `3 · 10^9`, a total of shelves in about `6 · 10^14`. The type must fit the biggest layer you print.

How we tested it:

- The brute force, applying vans shelf by shelf, checked every small test.
- Every sample and most random tests catch answering from the morning stock.
- Vans that overlap or touch, and questions that cut through them, catch the "1 layer short" sum `d[l] + ... + d[r]`.
- Vans that end at shelf `n` check the size of `d`; questions of 1 shelf check `l = r`; questions from shelf 1 check `pre[0]`.
- Shelves at `10^9` with vans of `10^4` push the totals to about `6 · 10^13`, which catches `int`.
- `2 · 10^5` shelves with `5 · 10^4` vans and questions that cover almost every shelf catch the O((m + q) · n) loops.

Common mistakes:

- Answering from the morning stock, or adding the vans but forgetting `a[i]`.
- Summing `d[l] + ... + d[r]` after 1 prefix pass, which stops 1 layer short.
- Making `d` of size `n + 1`, so a van with `r = n` writes past the end.
- Using `pre[l]` instead of `pre[l - 1]`, which drops shelf `l` from the answer.
- Keeping `pre` (or `fin`) in a 32-bit `int`.

Related problems in this chapter: `bus-route-boarding` (a difference array for range updates on its own), `salary-hike-rounds` (many range updates, then the final values), and `paint-then-rectangle-sums` (the same 2 layers in 2D: a 2D difference array, then a 2D prefix sum).

Interview follow-ups:

- **What if questions and vans are mixed?** Then 1 pass is not enough. Use a Fenwick tree with range update and range sum (2 trees, one of `d[i]` and one of `i · d[i]`), at O(log n) per van and per question.
- **What if only 1 question comes, after all the vans?** Then layer 2 is not needed: 1 running sum over `d` and a plain loop over `l..r` is enough. The prefix array pays off only with many questions.
- **What if a van can take packets away (`x < 0`)?** The same code works: the marks and the sums do not care about signs. Only the output can now be negative, and the bounds for the type change.
- **What if the shelves stand in a grid and a van fills a rectangle?** Use a 2D difference array with 4 marks per van, a 2D running sum to get the final grid, then a 2D prefix sum for rectangle questions. The same 2 layers, in 2D.
- **What if `n` is `10^9` but there are only `2 · 10^5` vans?** Only the shelves where some van starts or stops matter. Sort those points, compress them, and run the same 2 layers over the gaps between them.

**Revision card:** vans → `d[l] += x`, `d[r + 1] -= x` (size `n + 2`); 1 pass: `add += d[i]`, `fin[i] = a[i] + add`, `pre[i] = pre[i - 1] + fin[i]`; answer `pre[r] - pre[l - 1]`; O(n + m + q); 64-bit; all vans before all questions.

**When all the updates come before all the questions, count the layers: 1 running sum turns the difference array into values, and 1 more turns the values into answers.**
