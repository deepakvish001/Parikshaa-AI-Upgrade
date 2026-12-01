## Problem

**A row has `n` seats with 0 laddoos each. There are `m` rounds. A round `l..r` gives `1` laddoo to seat `l`, `2` to seat `l + 1`, and so on, up to `r - l + 1` to seat `r`. Print the laddoos of every seat after all rounds.**

```
Input:
6 2
2 4
3 6

Output:
0 1 3 5 3 4
```

Round `2..4` gives 1, 2, 3 to seats 2, 3, 4. Round `3..6` gives 1, 2, 3, 4 to seats 3, 4, 5, 6. Seat 3 ends with `2 + 1 = 3`, seat 4 with `3 + 2 = 5`, and seat 1, which no round reaches, with 0.

## Understand The Problem

Before any code, let's be clear about what 1 round does. In the lesson, a range update added **the same** number `x` to every position of `l..r`. Here a round does not add the same number. It adds a **growing** number: 1 at the start, then 1 more at each next seat. The amounts form an arithmetic progression with first term 1 and step 1.

Let's write Sample 1 as a table. Each row is 1 round, and the last row is the sum.

| seat | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| round `2..4` | 0 | 1 | 2 | 3 | 0 | 0 |
| round `3..6` | 0 | 0 | 1 | 2 | 3 | 4 |
| total | 0 | 1 | 3 | 5 | 3 | 4 |

The output is the last row. Notice 2 things in the table. First, inside a round, each seat gets exactly 1 more than the seat on its left. Second, right after the round ends, the amount drops back to 0 in one jump: round `2..4` gives 3 to seat 4 and 0 to seat 5. Both facts will matter.

> **Note:** Ask yourself "what is the same in every position of the range?" before you reach for a difference array. A plain difference array needs the same **amount** everywhere. Here the amount changes, but the **step** between neighbours is the same. That is the clue to the whole problem.

The shape of the solution, before we know it:

```
read n, m -> record each round in O(1) -> one O(n) pass (or two) -> print n numbers on 1 line
```

### Questions about the input

- How many seats? **From 1 to 2 · 10^5.**
- How many rounds? **From 1 to 2 · 10^5.**
- Is `l ≤ r` always? **Yes,** and both are between 1 and `n`. A round can be 1 seat long, when `l = r`.
- Can rounds overlap or repeat? **Yes.** The laddoos of all rounds add up.
- Can a round end at the last seat? **Yes,** `r = n` is allowed. Keep that in mind when a formula writes something at `r + 1` or `r + 2`.

### Questions about the output

- How many numbers? **Exactly `n`, on 1 line,** separated by single spaces.
- What if a seat is never reached? **It prints 0.**
- How big can a number get? In 1 round, seat `j` gets at most `j` laddoos (when `l = 1`). With `m` rounds that is at most `m · j ≤ 2 · 10^5 · 2 · 10^5 = 4 · 10^10`. A 32-bit `int` stops at `2,147,483,647`, about `2.1 · 10^9`. **So the counts need 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few examples by hand, starting from seat 1.

**Example 1:** Sample 1, `n = 6`, rounds `2..4` and `3..6` → `0 1 3 5 3 4`.

**Why this example?** The 2 rounds overlap on seats 3 and 4, the second one ends at the last seat (`r = n`), and seat 1 is never reached. It also shows the drop after a round: seat 5 gets 0 from the first round even though seat 4 got 3.

**Example 2:** `n = 5`, rounds `1..5`, `1..5`, `2..2` → `2 5 6 8 10`.

**Why this example?** A full round twice doubles 1, 2, 3, 4, 5. And the round `2..2` is the smallest kind: 1 seat that gets exactly 1 laddoo, because `r - l + 1 = 1`.

**Example 3:** `n = 4`, round `1..2` → `1 2 0 0`.

**Why this example?** It is the trap for clean-up. After the round stops at seat 2, seats 3 and 4 must go back to 0. A solution that stops the growth but forgets to take the laddoos back prints `1 2 2 2`.

Let's hand run Example 1 the slow way, seat by seat, keeping a list `a` of 6 counts that starts as `0 0 0 0 0 0`.

- Round `2..4`: seat 2 gets 1, seat 3 gets 2, seat 4 gets 3. Now `a = 0 1 2 3 0 0`.
- Round `3..6`: seat 3 gets 1, seat 4 gets 2, seat 5 gets 3, seat 6 gets 4. Now `a = 0 1 3 5 3 4`.

That matches. Now let's look at the **differences between neighbours**, `a[j] - a[j - 1]`, with `a[0] = 0`, for each round on its own:

| seat | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| round `2..4`, amounts | 0 | 1 | 2 | 3 | 0 | 0 | 0 |
| its differences | 0 | 1 | 1 | 1 | -3 | 0 | 0 |
| round `3..6`, amounts | 0 | 0 | 1 | 2 | 3 | 4 | 0 |
| its differences | 0 | 0 | 1 | 1 | 1 | 1 | -4 |

Seat 7 does not exist, but it is useful to imagine it: that is where the second round's drop would be.

Observations:

- **Inside a round, the difference is 1 on every seat from `l` to `r`.** Seat `l` gets 1 more than seat `l - 1` (which got 0), and every next seat gets 1 more again.
- **Right after the round, at `r + 1`, the difference is `-(r - l + 1)`.** The amount falls from `r - l + 1` back to 0 in one step.
- **After that, the difference is 0.** Nothing changes any more.
- **So the differences of 1 round are "add 1 on `l..r`" plus "1 point of `-(r - l + 1)` at `r + 1`".** And "add 1 on `l..r`" is exactly the range update of the lesson. A difference array can record it.

**A wrong turn first.** The lesson's move is fresh in the mind: `d[l] += x`, `d[r + 1] -= x`, then 1 prefix pass. So the hand writes `d[l] += 1`, `d[r + 1] -= 1` for each round. On Example 1 that gives `0 1 2 2 1 1`. **But this gives the wrong answer!** The answer is `0 1 3 5 3 4`. The plain difference array adds the same 1 to every seat of the round, so it counts how many rounds passed each seat. It cannot make the amounts grow. **Lesson: a 1-level difference array adds a constant. When the amounts grow by a fixed step, the constant thing is the step, so the difference array must record steps, and you need 1 more prefix pass.**

**A second wrong turn.** Now we record the steps: `e[l] += 1` and `e[r + 1] -= 1`, then prefix twice. The first prefix gives a step of 1 on `l..r`, and the second prefix turns the steps into 1, 2, 3, ... . On Example 3, round `1..2`, the steps are `1 1 0 0` and the counts are `1 2 2 2`. **But this gives the wrong answer!** The answer is `1 2 0 0`. Cancelling the step at `r + 1` stops the **growth**, but the count that was built up, `r - l + 1 = 2`, stays and is carried to every seat after `r`. **Lesson: with 2 levels you must clean up 2 things after the range: the step (so it stops growing) and the value (so it drops back to 0).**

### Brute force

The plain way follows the story: for each round, walk the seats from `l` to `r` and add `j - l + 1`.

```
a = n zeros (64-bit)
for each round (l, r):
    for j = l .. r:
        a[j] += j - l + 1
print a[1..n]
```

It is clearly correct: it does what Ramesh Chacha does, laddoo by laddoo.

How slow is it? A round can cover all `n` seats. With `n = 2 · 10^5` and `m = 2 · 10^5` that is up to `4 · 10^10` additions. Our largest tests have `8 · 10^4` seats and `1.1 · 10^5` rounds that cover almost the whole row, about `8.8 · 10^9` additions. The Java version takes more than 8 seconds there against a limit of 2 seconds. It is a fine checker for small tests.

Where is the waste? Every round touches every seat in its range, one by one, even though the whole round is described by just 2 numbers, `l` and `r`. We want to write each round down in O(1) and do the walking only once, at the end, for all rounds together.

### Optimal

From the observations, the differences `d[j] = a[j] - a[j - 1]` of 1 round are:

- `+1` on every seat of `l..r`,
- `-(r - l + 1)` at seat `r + 1`,
- `0` everywhere else.

The first part is a range update, so let's take differences **once more**. Call `e[j] = d[j] - d[j - 1]`, the difference of the difference. For 1 round with `len = r - l + 1`:

- At `l`: `d` jumps from 0 to 1, so `e[l] = +1`.
- Inside `l + 1..r`: `d` stays at 1, so `e` is 0.
- At `r + 1`: `d` falls from 1 to `-len`, so `e[r + 1] = -len - 1 = -(len + 1)`.
- At `r + 2`: `d` comes back from `-len` to 0, so `e[r + 2] = +len`.

So each round is **3 changes in `e`**, whatever its length:

```
e[l]     += 1
e[r + 1] -= len + 1
e[r + 2] += len
```

And because a sum of rounds has the sum of their differences, we can put the 3 changes of every round into the same array `e`. At the end:

- **First prefix pass:** `slope[j] = e[1] + ... + e[j]`. This undoes 1 level of differences and gives `d[j]`, how much seat `j` gets more than seat `j - 1`.
- **Second prefix pass:** `a[j] = slope[1] + ... + slope[j]`. This undoes the second level and gives the laddoos of seat `j`.

Let's walk Example 1. Round `2..4` has `len = 3`: `e[2] += 1`, `e[5] -= 4`, `e[6] += 3`. Round `3..6` has `len = 4`: `e[3] += 1`, `e[7] -= 5`, `e[8] += 4`.

| j | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| e[j] | 0 | 1 | 1 | 0 | -4 | 3 | -5 | 4 |
| slope[j] | 0 | 1 | 2 | 2 | -2 | 1 | -4 | 0 |
| a[j] | 0 | 1 | 3 | 5 | 3 | 4 | 0 | 0 |

Seats 1 to 6 give `0 1 3 5 3 4`, the answer. Seats 7 and 8 are outside the row: they only hold the clean-up of the round that ends at `r = n = 6`, and we never print them. Notice that `a[7]` and `a[8]` come out as 0. That is the clean-up doing its job: after the last round, everything is back to 0.

Let's check Example 3 too, the one that caught the second wrong turn. Round `1..2`, `len = 2`: `e[1] += 1`, `e[3] -= 3`, `e[4] += 2`. So `e = 1 0 -3 2`, `slope = 1 1 -2 0`, `a = 1 2 0 0`. The `-3` at `r + 1` does 2 jobs at once: `-1` stops the growth, and `-2` takes back the 2 laddoos. The `+2` at `r + 2` then stops the falling.

> **Note:** Make `e` of size `n + 3` (indexes 0 to `n + 2`). A round with `r = n` writes to `e[n + 1]` and `e[n + 2]`. Those 2 extra cells are never printed, they only absorb the clean-up. An array of size `n + 1`, or even `n + 2`, runs past its end on such a round: in C++ that is undefined behaviour, in Java an exception.

**Another way to see it: 2 difference arrays.** Seat `j` gets `j - l + 1 = (j + 1) - l` from every round that covers it. Add this over all rounds that cover seat `j`:

```
a[j] = cnt[j] * (j + 1) - sumL[j]
```

where `cnt[j]` is the number of rounds covering seat `j`, and `sumL[j]` is the sum of their `l`. Both are plain range updates: a round adds 1 to `cnt` and `l` to `sumL` on `l..r`. So 2 ordinary difference arrays, each with 1 prefix pass, give the same answer. On Example 1, seat 4 is covered by both rounds: `cnt = 2`, `sumL = 2 + 3 = 5`, and `2 · 5 - 5 = 5`. Correct. This view is useful when the progression is not 1, 2, 3 but something like `a + b · (j - l)`: you get one plain difference array per term.

Both ways are O(n + m). We use the second-order array `e` in the code, because it shows the idea of this problem in its purest form: **when the amounts grow by a fixed step, take differences twice**.

**C++.**

```cpp
vector<long long> e(n + 3, 0);
for (int k = 0; k < m; k++) {
    int l, r;
    cin >> l >> r;
    long long length = r - l + 1;
    e[l] += 1;
    e[r + 1] -= length + 1;
    e[r + 2] += length;
}
vector<long long> slope(n + 1, 0), a(n + 1, 0);
for (int j = 1; j <= n; j++) {
    slope[j] = slope[j - 1] + e[j];
    a[j] = a[j - 1] + slope[j];
}
```

All 3 arrays are `long long`. Each single change to `e` is small, but many rounds can add into the same cell, and then the values are summed twice: the counts reach `4 · 10^10`.

**Java.**

```java
long[] e = new long[n + 3];
for (int k = 0; k < m; k++) {
    int l = in.nextInt(), r = in.nextInt();
    long length = r - l + 1;
    e[l] += 1;
    e[r + 1] -= length + 1;
    e[r + 2] += length;
}
long[] slope = new long[n + 1], a = new long[n + 1];
for (int j = 1; j <= n; j++) {
    slope[j] = slope[j - 1] + e[j];
    a[j] = a[j - 1] + slope[j];
}
```

`new long[n + 3]` starts filled with zeros, so no extra loop is needed. In Java an `int` overflow wraps around silently, so a wrong type gives a wrong number with no error.

**Why is it correct?** Take any 1 round. We showed that its 3 changes in `e`, prefixed twice, give exactly 1, 2, ..., `len` on `l..r` and 0 everywhere else (including seats `r + 1` and `r + 2`). The prefix pass is linear: the prefix of a sum is the sum of the prefixes. So prefixing the sum of all rounds' changes twice gives the sum of all rounds' amounts, which is exactly what the seats hold. The order of the rounds does not matter, and overlaps need no special care.

**Complexity boxes.** The brute force is O(n · m). Could sorting help? The rounds can come in any order, and the answer does not depend on it. A binary search needs something monotone, and the counts are not. O(n + m) means O(1) per round and O(n) at the end, which is exactly what 3 changes per round and 2 prefix passes give. We cannot do better, because we must read `2m` numbers and print `n`.

## Writing The Solution

If the table of `e`, `slope` and `a` is clear, the code is short. Sanity checks first:

- Is `e` of size `n + 3`, so that `e[r + 2]` with `r = n` is inside?
- Are the 3 changes `+1` at `l`, `-(len + 1)` at `r + 1` and `+len` at `r + 2`, with `len = r - l + 1`?
- Are both prefix passes done, the second one on the result of the first?
- Are all 3 arrays 64-bit, including `len` in the products and sums?
- Are the prefix passes done after all rounds are read, not after each round?
- Is the output 1 line of `n` numbers, built in 1 string?

**About the input and output size.** The largest tests have about 900 KB of input and about 870 KB of output: 1.1 · 10^5 lines of rounds, and 8 · 10^4 numbers of up to 10 digits. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and every version builds the whole line in 1 string and prints it once.

**Test it against the brute force.** A stress test is the best friend of any difference trick: a small script makes random inputs with `n` and `m` up to 10, runs the fast solution and the brute force, and stops at the first difference. For this problem it finds both wrong turns at once, because almost every random round ends before the last seat. It also finds an `e` of size `n + 1` quickly in C++ when you build with `-fsanitize=address`, because a round with `r = n` is common in small tests. It will not find the `int` overflow, because small tests have small counts; that needs a test with long rounds on purpose, and the hidden tests have several.

**A quick check on any output.** A round of length `len` hands out `1 + 2 + ... + len = len · (len + 1) / 2` laddoos in all. So the sum of the printed numbers must equal the sum of `len · (len + 1) / 2` over all rounds. On Sample 1 that is `3 · 4 / 2 + 4 · 5 / 2 = 6 + 10 = 16`, and indeed `0 + 1 + 3 + 5 + 3 + 4 = 16`. If your output fails this check, the clean-up is wrong: either laddoos leak past `r` (the total is too big) or seat `r` lost some (the total is too small). The check does not prove the answer right, but it catches the 2 most common bugs in 1 line.

**What overflow looks like.** In a hidden test with 1.05 · 10^5 rounds over the whole row of 8 · 10^4 seats, the last seat gets `105000 · 80000 = 8,400,000,000` laddoos. A Java solution with `int` prints `-189934592` there: the true value minus 2 times 2^32. Nothing crashes, nothing warns.

[[code-tabs]]

The C++ and Java code match step by step: read the rounds and put 3 changes in `e` for each, then 1 loop that does both prefix passes, then 1 output line. The C version keeps `slope` and `a` as 2 running variables instead of arrays, because each value is used only once, by the next seat. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly; our counts stay below `4 · 10^10`, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1. We watch each round put its 3 marks in `e`, and then the 2 prefix passes build the step and the count of each seat.

[[visual:laddoo-rounds-dry-run]]

The steps come out as 0, 1, 2, 2, -2, 1 and the counts as 0, 1, 3, 5, 3, 4. The step of seat 5 is negative: the first round drops from 3 to 0 there, while the second round still grows by 1, so seat 5 has 2 fewer than seat 4.

**Time complexity:** O(1) per round to record it and O(n) for the 2 prefix passes, so O(n + m) in all. For `n = m = 2 · 10^5` that is about `6 · 10^5` simple steps, against up to `4 · 10^10` for the brute force.

**Space complexity:** O(n) for `e` (the 2 prefix values can be running variables).

Interesting observations:

- **A difference array turns "add the same amount to a range" into 2 point changes.** A second-order difference turns "add a growing amount to a range" into 3 point changes.
- **The number of prefix passes is the level of the change.** A constant needs 1 pass, a straight line (1, 2, 3, ...) needs 2. A square (1, 4, 9, ...) would need 3.
- **Every level needs its own clean-up after `r`.** With 2 levels, 1 cell is not enough: we write at `r + 1` and at `r + 2`.
- **The clean-up cells past the row are real.** They must exist in the array, even though they are never printed.
- **Each change in `e` is small, but the sums are not.** A single change is at most `n + 1` in size, a step in `slope` is at most `m` in size, and a count in `a` goes up to `m · n`.

How we tested it:

- The brute force, walking every round, checked every small test.
- Rounds that end before the last seat, with seats after them that no round reaches, catch the missing value clean-up (Example 3 is a sample).
- Rounds of 1 seat and rounds that end at `r = n` check the 3 changes at the edges, and an `e` that is too short.
- The first sample and many random tests catch the plain 1-level difference array.
- Rounds that cover the whole row, `1..n`, again and again, push the counts to about `8.4 · 10^9`, which catches `int`.
- 8 · 10^4 seats with about 10^5 long rounds catch the round-by-round walk.

Common mistakes:

- Adding a constant with `d[l] += 1`, `d[r + 1] -= 1`: that counts rounds, it does not grow.
- Cleaning up only the step, with `-1` at `r + 1`, so the count stays after `r`.
- Putting the clean-up at `r` and `r + 1` instead of `r + 1` and `r + 2`, which takes seat `r`'s laddoos away.
- An `e` of size `n + 1` or `n + 2`, so `e[r + 2]` with `r = n` is out of bounds.
- Keeping `e`, `slope` or `a` in a 32-bit `int`.
- Doing the prefix passes after every round, which brings back the O(n · m) time.

Related problems in this chapter: `salary-hike-rounds` (the plain 1-level difference array, the same amount on a range), `paint-the-fence-layers` (counting how many ranges cover each position) and `bus-route-boarding` (range updates whose effect must stop right after `r`, the same clean-up idea at 1 level).

Interview follow-ups:

- **What if a round gives `s`, `s + t`, `s + 2t`, ... laddoos?** Use 2 plain difference arrays, one for the constant part `s - t · l` and one for the count of the step `t`, as in the `cnt` and `sumL` view; or scale the 3 changes of `e` and add a plain range update for the start.
- **What if the amounts count down, `r - l + 1` at seat `l` down to 1 at seat `r`?** The step is `-1`. Write the differences again: `e[l] += len`, `e[l + 1] -= len + 1`, `e[r + 2] += 1`. Derive it from the `d` table, do not guess it.
- **What if a round gives squares, 1, 4, 9, ...?** The differences of squares are 1, 3, 5, ..., which grow by a fixed step, so a third level of differences works, with clean-up at `r + 1`, `r + 2` and `r + 3`.
- **What if questions about single seats come between the rounds?** The prefix passes must then be live. 2 Fenwick trees over the difference arrays of `cnt` and `sumL` give O(log n) per round and per question.
- **What if `n` is up to 10^9 but `m` is small?** Keep only the positions that `e` touches, sort them, and do the prefix passes over the gaps between them. The counts inside a gap follow a straight line, so whole gaps can be summed at once.

**Revision card:** a round `l..r` that gives 1, 2, ..., `len`: `e[l] += 1`, `e[r + 1] -= len + 1`, `e[r + 2] += len`; prefix twice; size `n + 3`; 64-bit; O(n + m).

**When the amounts in a range grow by a fixed step, the step is the constant thing: take differences twice, and clean up both the step and the value after the range.**
