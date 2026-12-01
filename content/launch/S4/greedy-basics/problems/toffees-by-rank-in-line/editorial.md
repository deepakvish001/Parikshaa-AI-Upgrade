## Problem

**`n` children stand in a line with marks `marks[1..n]`. Every child gets at least 1 toffee, and a child with more marks than a neighbour gets more toffees than that neighbour. Print the fewest toffees in total.**

```
Input:
6
4 6 5 3 7 2

Output:
10
```

The best hand-out is `1 3 2 1 2 1`. The child with 5 marks needs 2 to beat the child with 3 marks behind it, so the child with 6 marks, who must beat the child with 5, needs 3. The child with 7 beats both neighbours with 2. The total is `1 + 3 + 2 + 1 + 2 + 1 = 10`, and no smaller total follows both rules.

## Understand The Problem

Let's not jump to code. The rules are short, but each word matters, so let's take them apart.

- **The line has an order.** Child 1 is at the front and child `n` at the back. Neighbours are only the child just in front and the child just behind. The first and the last child have 1 neighbour each.
- **Rule 1:** every child gets **at least 1** toffee. Nobody gets 0.
- **Rule 2:** if `marks[i] > marks[j]` for neighbours `i` and `j`, then child `i` gets **strictly more** toffees than child `j`.
- **Equal marks:** no rule at all. 2 neighbours with 8 marks each may get 2 and 1, or 1 and 1. This is easy to misread as "equal marks get equal toffees". It is not.
- **The goal:** the smallest **total**. We print 1 number, not the hand-out.

Here is Sample 1 with positions. Our code counts from 0, so child `i + 1` of the statement is index `i` in the code:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| marks | 4 | 6 | 5 | 3 | 7 | 2 |
| toffees | 1 | 3 | 2 | 1 | 2 | 1 |

Check the rules on every pair of neighbours: `4 < 6` and `1 < 3`; `6 > 5` and `3 > 2`; `5 > 3` and `2 > 1`; `3 < 7` and `1 < 2`; `7 > 2` and `2 > 1`. All good.

> **Note:** In an interview, ask "what happens with equal marks?" before you write anything. A rule like "equal marks get equal toffees" gives a different problem with a different answer, and both versions are common.

The shape of the solution, before we know it:

```
read n and marks -> work out each child's need -> add the needs up -> print the total
```

### Questions about the input

- How many children? **From 1 to 10^5.**
- How big are the marks? **From 0 to 10^6.** 0 is allowed.
- Can neighbours have equal marks? **Yes,** and then there is no rule between them.
- Are the marks sorted? **No.** They can rise, fall, zigzag or stay flat.
- Can there be 1 child? **Yes.** Then the answer is 1.

### Questions about the output

- Is there always an answer? **Yes.** The rules never contradict each other, because "more marks" never runs in a circle.
- How small can it be? **`n`**, when every neighbour pair has equal marks: 1 toffee each.
- How big can it be? With 10^5 children in rising order, the children need `1, 2, 3, ..., 10^5` toffees, so the total is `10^5 · (10^5 + 1) / 2 = 5000050000`. **That is more than `2,147,483,647`**, the largest `int`. The total needs 64 bits: `long long` in C++, `long` in Java. A single child never needs more than `10^5`, so `int` is fine for each child.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's try a few lines by hand.

**Example 1:** Sample 1, `4 6 5 3 7 2` → `10`.

**Why this example?** It has rises and falls, and one child (the one with 6 marks) whose need comes from the **right** side through a chain: 6 beats 5, and 5 beats 3.

**Example 2:** `5 5 5 8 8` → `6`.

**Why this example?** It has equal neighbours. The first 3 children get 1 each. The last child has 8 marks, the highest, yet gets 1 toffee, because its only neighbour also has 8.

**Example 3:** `9 7 4 2` → `10`.

**Why this example?** The marks only fall. Everything is forced from the back: the last child gets 1, then 2, 3, 4 towards the front. A method that only looks at the child in front gets this wrong.

**Example 4:** `1 2 3 1` → `7`.

**Why this example?** The child with 3 marks is a peak whose need from the **left** side (3, from the rising streak `1 2 3`) is larger than its need from the right side (2, it only has to beat the last child). A method that lets the right side overwrite the left side breaks here.

Let's start from index 0 of Example 1 and only look at the child in front first:

- index 0 has nobody in front: 1.
- index 1: `6 > 4`, so it needs 1 more than index 0: 2.
- index 2: `5 < 6`, no rule from the front: 1.
- index 3: `3 < 5`: 1.
- index 4: `7 > 3`: 2.
- index 5: `2 < 7`: 1.

That gives `1 2 1 1 2 1`. Now check the rules behind each child. Index 2 has 5 marks and index 3 has 3, but both have 1 toffee. Broken. So we look from the back:

- index 5 has nobody behind: 1.
- index 4: `7 > 2`: 2.
- index 3: `3 < 7`: 1.
- index 2: `5 > 3`: 2.
- index 1: `6 > 5`: 3.
- index 0: `4 < 6`: 1.

That gives `1 3 2 1 2 1`. Each child must satisfy both lists at once, so each child takes the larger number: `1 3 2 1 2 1`, total 10.

Observations:

- **A child's need from the front is the length of the rising streak that ends at it.** At index 1 the streak `4 6` has length 2.
- **A child's need from the back is the length of the falling streak that starts at it,** read from the front. At index 1 the streak `6 5 3` has length 3.
- **The 2 sides do not interfere.** Whatever we give for the front side, the back side asks its own question.
- **Equal marks break a streak.** A streak counts only strict rises, so `5 5` starts a new streak of length 1.

### Tempting wrong greedies

The lesson says: try to break a greedy before you trust it. Here are 3 that look fine and are not.

**Wrong greedy 1: 1 pass from the front.** Give each child 1 more than the child in front when its marks are higher, else 1. On `9 7 4 2` every child has fewer marks than the child in front, so everyone gets 1: total 4. **But this gives the wrong answer!** The child with 9 marks has more than the child with 7 behind it but the same number of toffees. The right answer is `4 3 2 1`, total 10. **Lesson: a rule about both neighbours needs a look from both sides.**

**Wrong greedy 2: count the lower neighbours.** Give each child 1, plus 1 for each neighbour with fewer marks. It looks fair: you get a bonus for each neighbour you beat. On `1 2 3`: the first child beats nobody, 1; the second beats the first, 2; the third beats the second, 2. Total 5. **But this gives the wrong answer!** The third child has 2 toffees, the same as the second, but more marks. The right answer is `1 2 3`, total 6. **Lesson: the rules chain. A child must beat a neighbour who must beat a neighbour, so the need can grow along the whole streak, not just 1 step.**

**Wrong greedy 3: 2 passes, but the second one overwrites.** Do the front pass, then go from the back and set `c[i] = c[i + 1] + 1` whenever `marks[i] > marks[i + 1]`. On `1 2 3 1` the front pass gives `1 2 3 1`. The back pass reaches index 2: `3 > 1`, so it sets `c[2] = c[3] + 1 = 2`. Now the hand-out is `1 2 2 1`, total 6. **But this gives the wrong answer!** The child with 3 marks now ties with the child with 2 marks in front. The right answer keeps 3: `1 2 3 1`, total 7. **Lesson: when 2 conditions each demand "at least", the answer is the larger demand, so combine with `max`, never by replacing.**

### Brute force

The safest idea follows the rules directly. Start with 1 toffee each. Sweep the line from front to back, and wherever a rule is broken, raise the child with more marks to 1 more than the neighbour. Keep sweeping until a whole sweep changes nothing.

```
c = [1, 1, ..., 1]
repeat:
    changed = false
    for i = 0 .. n-1:
        if i > 0 and marks[i] > marks[i-1] and c[i] <= c[i-1]:
            c[i] = c[i-1] + 1, changed = true
        if i < n-1 and marks[i] > marks[i+1] and c[i] <= c[i+1]:
            c[i] = c[i+1] + 1, changed = true
until not changed
print sum of c
```

**Why is it correct?** Every raise is forced. Take any valid hand-out `d`. At the start `c[i] = 1 ≤ d[i]` for every child. When we raise `c[i]` to `c[j] + 1` because `marks[i] > marks[j]`, we know `d[i] > d[j] ≥ c[j]`, so `d[i] ≥ c[j] + 1`, and `c` still stays at or below `d`. So `c` never passes any valid hand-out, and when it stops it is valid itself. A valid hand-out that is at or below every valid hand-out is the smallest.

**How slow is it?** A sweep from the front handles a rising streak at once, because each child sees the already-raised child in front. But a falling streak moves only 1 step per sweep: on `9 7 4 2` the sweeps give `2 2 2 1`, then `3 3 2 1`, then `4 3 2 1`, then 1 more sweep to see that nothing changes. A falling line of `10^5` children needs about `10^5` sweeps of `10^5` children each: about `10^10` steps. Our C++ version of it runs for 14 seconds on such a line, against a limit of 1 second.

Where is the waste? Each sweep re-checks the whole line to move 1 number by 1. But we already know where the numbers will end up: the length of a streak. We can compute the streaks directly.

### Optimal

Two passes and a `max`.

**Pass 1, from the front:** `left[0] = 1`, and for `i = 1..n-1`:

```
left[i] = left[i-1] + 1   if marks[i] > marks[i-1]
left[i] = 1               otherwise
```

**Pass 2, from the back:** `right[n-1] = 1`, and for `i = n-2` down to `0`:

```
right[i] = right[i+1] + 1   if marks[i] > marks[i+1]
right[i] = 1                otherwise
```

**Answer:** child `i` gets `max(left[i], right[i])`, and we print the sum.

Let's run Example 1, `4 6 5 3 7 2`:

| index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| marks | 4 | 6 | 5 | 3 | 7 | 2 |
| left | 1 | 2 | 1 | 1 | 2 | 1 |
| right | 1 | 3 | 2 | 1 | 2 | 1 |
| max | 1 | 3 | 2 | 1 | 2 | 1 |

The sum is 10. Example 4, `1 2 3 1`: `left = 1 2 3 1`, `right = 1 1 2 1`, max `1 2 3 1`, total 7. The peak keeps its 3 from the left side, which is what wrong greedy 3 lost. Example 2, `5 5 5 8 8`: `left = 1 1 1 2 1` (the second 8 is not more than the first 8, so its streak restarts), `right = 1 1 1 1 1`, total 6. Example 3, `9 7 4 2`: `left = 1 1 1 1`, `right = 4 3 2 1`, total 10.

**C++.**

```cpp
vector<int> left(n, 1), right(n, 1);
for (int i = 1; i < n; i++)
    left[i] = (marks[i] > marks[i - 1]) ? left[i - 1] + 1 : 1;
for (int i = n - 2; i >= 0; i--)
    right[i] = (marks[i] > marks[i + 1]) ? right[i + 1] + 1 : 1;
long long total = 0;
for (int i = 0; i < n; i++) total += max(left[i], right[i]);
```

Each `left[i]` and `right[i]` is at most `10^5`, so they fit in `int`. Only `total` needs `long long`.

**Java.**

```java
int[] left = new int[n], right = new int[n];
Arrays.fill(left, 1);
Arrays.fill(right, 1);
for (int i = 1; i < n; i++)
    left[i] = (marks[i] > marks[i - 1]) ? left[i - 1] + 1 : 1;
for (int i = n - 2; i >= 0; i--)
    right[i] = (marks[i] > marks[i + 1]) ? right[i + 1] + 1 : 1;
long total = 0;
for (int i = 0; i < n; i++) total += Math.max(left[i], right[i]);
```

`new int[n]` starts with zeros, so we fill both arrays with 1 first. In Java an `int` total would not crash on overflow: it would wrap around and print a wrong number with no warning.

### Why the greedy is right

We need 2 facts: no valid hand-out can be smaller at any child, and our hand-out is valid. Together they say our total is the least. This is the "stays ahead" idea applied child by child: the greedy gives each child the least it could ever get.

**Fact 1: every valid hand-out `d` has `d[i] ≥ left[i]`.** Look at the rising streak that ends at child `i`: children `i - left[i] + 1, ..., i`, each with more marks than the one in front. Rule 1 gives the first of them at least 1. Rule 2 gives each next one at least 1 more than the one before. So child `i` gets at least `left[i]`. In the same way, the falling streak that starts at child `i` gives `d[i] ≥ right[i]`. So **`d[i] ≥ max(left[i], right[i])` for every child.**

**Fact 2: `c[i] = max(left[i], right[i])` follows both rules.** Rule 1 holds because both needs are at least 1. For Rule 2, take neighbours with `marks[i] > marks[i - 1]`. Then `left[i] = left[i - 1] + 1`. Also `right[i - 1] = 1`, because child `i - 1` does not have more marks than child `i`. So `c[i - 1] = max(left[i - 1], 1) = left[i - 1]`, and `c[i] ≥ left[i] = left[i - 1] + 1 > c[i - 1]`. The case `marks[i] > marks[i + 1]` is the mirror image with `right`. Equal marks give no rule to check.

So the greedy total is at most the total of any valid hand-out (Fact 1, summed over all children) and is itself valid (Fact 2). It is the fewest.

You can also say it as an exchange. Take any best hand-out. If some child has more than `max(left[i], right[i])`, lower that child to exactly `max(left[i], right[i])`; by Fact 2 applied to the new numbers the rules still hold, and the total did not grow. Doing this for every child turns any best hand-out into ours without making it worse, so ours is a best hand-out too.

> **Note:** "At least this much, and this much is enough" is a strong proof pattern for greedy problems that assign numbers. First show a lower bound that every answer must meet, then show your answer meets it exactly.

**A picture of the answer.** Draw the marks as a hill profile, child by child. Every valley child (no neighbour with fewer marks) gets 1. Walking up a slope from a valley, the toffees climb 1, 2, 3, ... one step per child. A peak sits at the top of 2 slopes, one from each side, and takes the longer of the 2 climbs. On Example 1, the peak with 6 marks has a climb of 2 from the left (`4 6`) and 3 from the right (`3 5 6`, read from the back), so it gets 3. The peak with 7 marks has climbs of 2 and 2, so it gets 2. That is the whole answer in words: **valleys get 1, slopes count up, peaks take the longer slope.** A flat step (equal marks) acts like a valley for the slope that starts after it.

**The brute force, run on Example 1.** Start with `1 1 1 1 1 1`. Sweep 1: index 1 beats index 0, so it becomes 2; index 1 also beats index 2 but already has more; index 2 beats index 3, so it becomes 2; index 4 beats index 3, becomes 2, and beats index 5, already more. Now `1 2 2 1 2 1`, and index 1 (6 marks) ties with index 2 (5 marks). Sweep 2 raises index 1 to 3: `1 3 2 1 2 1`. Sweep 3 changes nothing and stops. 3 sweeps for 6 children is fine; the trouble is only on long falling runs, where the fix walks 1 step per sweep.

**Complexity boxes.** The brute force is O(n^2) on a falling line. Could sorting help? Sorting by marks and handing out in that order also works, in O(n log n): each child takes 1 more than the larger of its lower-marked neighbours, which are already done. That is a real alternative, but the 2 passes are simpler and O(n). O(n) is the floor, because every mark must be read.

## Writing The Solution

If the table is clear, the code is short. Sanity checks first:

- Do both arrays start at 1, not 0?
- Does pass 1 compare with `i - 1` and pass 2 with `i + 1`?
- Is pass 2 running **backwards**, from `n - 2` down to `0`? Running it forwards would use `right[i + 1]` before it is computed.
- Is the comparison strict, `>`, so equal marks restart a streak?
- Is the combination `max`, not a replacement?
- Is `total` 64-bit?

**About the input size.** The largest tests have `10^5` marks of up to 7 digits, about 800 KB. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`; Java uses the `In` class with a `BufferedReader`. The output is 1 number.

**Test it against the brute force.** A stress test with random lines of 5 to 10 children and marks from 0 to 2 is perfect here: small mark ranges make equal neighbours, rises and falls all common. It finds wrong greedies 1, 2 and 3 within a few tries. It will not find an `int` total, because small lines have small totals; that needs the hidden test with `10^5` rising marks.

[[code-tabs]]

The C++, Java and Python code match step by step: read the marks, the front pass, the back pass, then the sum of maxima. The C version saves 1 array: it runs the back pass with `right` as a single variable and adds `max(left[i], right)` at once. The JavaScript version uses `Int32Array` for the needs; the total stays far below `2^53`, so a plain Number holds it exactly.

## Testing / Reflection

Let's run the code on Sample 1. We watch `left` fill from the front, then `right` fill from the back, with each child's final need.

[[visual:toffee-passes-dry-run]]

`left` becomes `1 2 1 1 2 1` and `right` becomes `1 3 2 1 2 1`. The maxima are `1 3 2 1 2 1`, and the total is 10.

**Time complexity:** O(n). Each pass does O(1) work per child, and the final sum is 1 more pass. For `n = 10^5` that is about `3 · 10^5` simple steps, against about `10^10` for the sweeping brute force on a falling line.

**Space complexity:** O(n) for `left` and `right`. The C version shows it can be 1 array plus a few variables.

Interesting observations:

- **2-sided rules split into 2 one-sided problems.** Each side is easy alone, and `max` joins them because both are "at least" demands.
- **The answer is a sum of streak lengths.** Each child's need is the longer of the rising streak into it and the falling streak out of it.
- **Equal marks are free.** They cut streaks, which makes the answer smaller, never larger.
- **The brute force is a fixed-point computation.** Raising only what is forced converges to the smallest valid answer; the 2 passes jump straight to that fixed point.
- **Overflow hides in the sum, not in the parts.** Each need fits in `int`; only the total needs 64 bits.
- **The best hand-out is unique.** Every valid hand-out is at least ours at every child, so any hand-out with the same total must equal ours child by child. That is why printing the hand-out instead of the total would still have exactly 1 right answer.

How we tested it:

- The brute force (sweep and fix until stable) checked every small test.
- `9 7 4 2` and the falling tests catch the single front pass.
- `1 2 3` and rising tests catch counting lower neighbours.
- `1 2 3 1` and the mountain tests catch overwriting instead of `max`.
- `10^5` rising marks give `5000050000`, which catches an `int` total.
- `10^5` falling marks, and long falling runs inside mountains and saw shapes, catch the O(n^2) sweeping.
- Lines with all marks equal check that the answer is `n`.

Common mistakes:

- Only 1 pass, from 1 side.
- Treating equal marks as a rule (equal toffees, or more toffees).
- Running the back pass forwards.
- Replacing the front-pass value instead of taking the `max`.
- An `int` total.

Related problems in this chapter: `letter-boxes-split` (a running value that only grows inside a part, then restarts), `most-balanced-slices` (a 1-pass greedy with a counter and a "stays ahead" proof) and `two-centre-exam-allotment` (a greedy whose proof is an exchange between 2 choices).

Interview follow-ups:

- **What if the children stand in a circle?** Then there is no first child. A child with the lowest marks needs only 1 toffee. Cut the circle at that child, put the same child at both ends of the line, and run the 2 passes on that line of `n + 1` places.
- **What if neighbours with equal marks must get equal toffees?** Merge each run of equal marks into 1 block, solve the line of blocks, and give every child its block's number.
- **Can you do it in O(1) extra space?** Yes, by walking the line once and counting the lengths of each rising run and each falling run, and giving the peak between them the larger length.
- **What if we need the hand-out, not just the total?** Print `max(left[i], right[i])` for each child. The best hand-out is unique here: Fact 1 and Fact 2 show every child gets exactly its lower bound.
- **What if a child can have up to 3 neighbours, as in a grid?** The rules form a graph without cycles of "more marks", and the same idea works by handing out in increasing order of marks.

**Revision card:** `left[i]` = rising streak into `i`; `right[i]` = falling streak out of `i`; child gets `max(left[i], right[i])`; sum in 64-bit; O(n); lower bound from the streaks, and the max meets both rules; test `9 7 4 2`, `1 2 3`, `1 2 3 1`.

**When a rule looks both ways, solve each way on its own and combine the demands with `max`: every "at least" must be met, and meeting the largest one meets them all.**
