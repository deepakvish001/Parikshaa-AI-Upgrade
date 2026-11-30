## Problem

**A fence has `n` planks. `m` volunteers each paint the planks `l` to `r` once, adding 1 coat to each. Count the planks that end up with at least `k` coats.**

```
Input:
10 4 2
1 5
3 7
4 4
6 10

Output:
5
```

The 4 ranges give the planks 1 to 10 these coats: `1 1 2 3 2 2 2 1 1 1`. Planks 3, 4, 5, 6 and 7 have 2 or more coats. That is 5 planks, so we print 5.

## Understand The Problem

Let's not jump to code. Let's first pin down what one volunteer does, and what exactly we count.

A volunteer with the range `l r` touches **every plank from `l` to `r`, both ends included**. Each of those planks gets **exactly 1 more coat**. Nothing else changes. So after all `m` volunteers, the coats on plank `i` are simply **the number of ranges that contain `i`**.

Then we count. The teacher wants **at least `k` coats**. A plank with `k` coats counts. A plank with `k + 1` coats also counts. Only planks with fewer than `k` coats are left out. This word "at least" is the whole question, so read it twice.

Now the details that decide the output:

- **Planks are numbered from 1 to `n`.** A range never leaves the fence: `1 ≤ l ≤ r ≤ n`.
- **A range can be a single plank,** when `l = r`. That plank still gets its coat.
- **Ranges can overlap, nest, or just touch.** The ranges `1 2` and `3 4` touch, but no plank is in both.
- **The answer can be 0.** If no plank reaches `k` coats, we print 0. It can also be `n`, when every plank reaches `k`.
- **We print 1 number,** not the coats themselves.

The shape of the solution, before we know it:

```
read the m ranges -> find the coats on every plank -> count the planks with coats >= k -> print the count
```

> **Note:** Underline the comparison words in a statement: "at least", "more than", "exactly", "at most". Each one is a different operator in code (`>=`, `>`, `==`, `<=`), and choosing the wrong one is a silent bug that still passes many tests.

### Questions about the input

- How many planks? **From 1 to 10^6.**
- How many volunteers? **From 1 to 5 · 10^4.**
- How long is a range? **From 1 plank to the whole fence.** `l = r` and `l = 1, r = n` are both allowed.
- Can `k` be larger than the number of volunteers? **No.** `1 ≤ k ≤ m`, so it is at least possible for a plank to reach `k`.
- How big can a coat count get? **At most `m = 5 · 10^4`.** It fits easily in an `int`, so no 64-bit type is needed here.

### Questions about the output

- Is there always an answer? **Yes.** The count always exists, even when it is 0.
- What is the largest answer? **`n`,** when every plank has at least `k` coats.
- Can several outputs be right? **No.** A count is a single number.

Short questions, but each one changes the code: the size of the arrays, the comparison, and whether we need `long long`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 10, k = 2`, ranges `1 5`, `3 7`, `4 4`, `6 10` → `5`.

**Why this example?** It has overlaps, a 1-plank range (`4 4`), and a range that ends on the last plank (`6 10`). Plank 4 gets 3 coats, more than `k`, so it tests "at least" and not "exactly". It is small enough to draw on paper.

**Example 2:** `n = 5, k = 2`, ranges `1 5`, `2 5`, `5 5` → `4`.

**Why this example?** Every range ends at plank 5, the last plank of the fence. The coats are `1 2 2 2 3`. Here the end of the range is the edge of the array, and we will see that this needs 1 extra box.

**Example 3:** `n = 6, k = 2`, ranges `1 2`, `3 4`, `5 6` → `0`.

**Why this example?** The ranges touch, but they never overlap. Every plank has exactly 1 coat, so no plank reaches 2. The answer is 0, and the code must print it, not nothing.

Let's start from plank 1 on Example 1 and count by hand, the slow and sure way. For each plank, we ask every range "do you contain me?":

- Plank 1: only `1 5` contains it. 1 coat.
- Plank 2: only `1 5`. 1 coat.
- Plank 3: `1 5` and `3 7`. 2 coats. Counts.
- Plank 4: `1 5`, `3 7` and `4 4`. 3 coats. Counts.
- Plank 5: `1 5` and `3 7`. 2 coats. Counts.
- Plank 6: `3 7` and `6 10`. 2 coats. Counts.
- Plank 7: `3 7` and `6 10`. 2 coats. Counts.
- Planks 8, 9, 10: only `6 10`. 1 coat each.

5 planks count. That is the brute force in words.

Observations:

- **The coats on a plank only depend on how many ranges contain it.** The order in which the volunteers come does not matter.
- **Every range adds the same amount, 1, to a block of neighbours.** That is a **range update**, and this chapter has a tool for exactly that.
- **We do not need the coats at any moment in between.** We only read them once, after all the painting is done. That is what makes the cheap trick possible.
- **The answer needs the coats of every plank,** so we must at least look at all `n` planks once.

### Brute force

The plain way does what the volunteers do: it paints.

```
coats = array of n + 1 zeros
for each range l r:
    for p = l to r:
        coats[p] = coats[p] + 1
answer = 0
for p = 1 to n:
    if coats[p] >= k: answer = answer + 1
print answer
```

This is clearly correct: after the loops, `coats[p]` is exactly the number of ranges that contain `p`.

How slow is it? The painting loop does `r - l + 1` steps for each range. In the worst case, every volunteer paints almost the whole fence. Then it is about `m · n = 5 · 10^4 · 10^6 = 5 · 10^10` additions. Even fast C++ does only about 10^9 simple steps per second, so this needs close to a minute, and the limit is 1 second. On our machine the C++ version of this loop took about 16 seconds on 1 such test. Our tests include fences where every volunteer paints over 90% of the planks, so this solution really fails there. On small tests it is a fine checker.

> **Note:** "Each operation touches a whole range" is the warning sign. If you have many operations and each one can be long, the total work is (number of operations) × (length), and that product is what you must compare with 10^8 to 10^9.

### Optimal

The waste is that a volunteer who paints 900 000 planks costs 900 000 steps, although all of those steps do the same thing: add 1. We want to write each volunteer down in **2 steps**, no matter how long the range is.

Here is the idea. Think of walking along the fence from plank 1 to plank `n`, holding a counter `cur` = "how many volunteers are painting here". A volunteer with range `l r` **joins** at plank `l` and **leaves** after plank `r`, that is, at plank `r + 1`. So we only need to remember 2 events per volunteer:

```
d[l]     += 1      // from plank l on, 1 more coat
d[r + 1] -= 1      // from plank r + 1 on, that coat is gone
```

This array `d` is the **difference array**. Then we walk:

```
cur = 0
for i = 1 to n:
    cur = cur + d[i]        // cur is now the coats on plank i
```

**Why does the running sum give the coats?** At plank `i`, the running sum `d[1] + d[2] + ... + d[i]` adds +1 for every range that has started at or before `i`, and -1 for every range whose end mark `r + 1` is at or before `i`, that is, every range with `r < i`. What is left is the number of ranges with `l ≤ i` and `r ≥ i`. Those are exactly the ranges that contain `i`. So `cur` at plank `i` is the coats on plank `i`.

Now a question about indices: why `r + 1` and not `r`? Because plank `r` is **inside** the range. It must still get its coat. The coat stops after it. If we wrote `d[r] -= 1`, the running sum would drop already at plank `r`, and plank `r` would lose its coat. Test it on the range `4 4`: with `d[4] += 1` and `d[4] -= 1`, the 2 marks cancel, and plank 4 gets nothing. That is clearly wrong: the volunteer painted plank 4.

And a question about size: when `r = n`, we write to `d[n + 1]`. So `d` needs boxes `0` to `n + 1`, that is **`n + 2` boxes**. We never read `d[n + 1]` in the walk, because the walk stops at `n`. It is only there so that the write is safe.

Let's walk Example 1. The 4 ranges write these marks:

- `1 5`: `d[1] += 1`, `d[6] -= 1`.
- `3 7`: `d[3] += 1`, `d[8] -= 1`.
- `4 4`: `d[4] += 1`, `d[5] -= 1`.
- `6 10`: `d[6] += 1`, `d[11] -= 1`.

```
i:     0  1  2  3  4   5  6   7   8  9  10   11
d[i]:  0  1  0  1  1  -1  0   0  -1  0   0   -1
cur:      1  1  2  3   2  2   2   1  1   1
```

Look at `d[6]`: it got -1 from the range `1 5` and +1 from the range `6 10`, so it is 0. One volunteer leaves and another joins at the same plank, and the counter stays at 2. The running sums are `1 1 2 3 2 2 2 1 1 1`, exactly the coats we counted by hand. The planks with `cur >= 2` are 3 to 7, so the answer is 5.

Example 2, the edge of the fence. The ranges `1 5`, `2 5`, `5 5` write `d[1] += 1`, `d[2] += 1`, `d[5] += 1` and three times `d[6] -= 1`. With `n = 5`, box 6 is box `n + 1`. The running sums for planks 1 to 5 are `1 2 2 2 3`. 4 planks have at least 2 coats. If `d` had only `n + 1` boxes, the write to `d[6]` would go out of range: an exception in Java, a crash or silent damage in C++.

**Why is it correct?** Each range is recorded by 2 marks that make the running sum exactly 1 larger on planks `l` to `r` and unchanged elsewhere. The marks of different ranges simply add up. So after all marks, the running sum at plank `i` is the number of ranges that contain `i`, which is the coats. We count each plank where that number is at least `k`, which is exactly the question.

Now the tempting wrong turns.

The first is to count `cur == k`. The question is about a target number, `k`, and "equal to the target" feels natural. On Example 3 it gives 0, which is right. **But this gives the wrong answer!** On Example 1, plank 4 has 3 coats. With `== 2` it is left out, and the program prints 4 instead of 5. The lesson: when the statement says "at least", a plank that has more is also fine. Translate the words, do not guess them.

The second wrong turn is `d[r] -= 1`. It looks symmetric with `d[l] += 1`, and in many problems the end of a range is "where it stops". On Example 1 it changes the coats to `1 1 2 2 1 2 1 1 1 0`, and only planks 3, 4 and 6 reach 2, so it prints 3. The lesson: the minus mark goes on the **first plank that is not painted**, which is `r + 1`. Say it as "the coat is still there at `r`".

> **Note:** When you write the 2 marks of a difference array, check them on a 1-element range `l = r`. The marks must not cancel. `d[l] += 1` and `d[l + 1] -= 1` give that 1 element its +1. `d[l] += 1` and `d[l] -= 1` give it nothing.

**C++: the difference array and 1 running sum.**

```cpp
vector<int> d(n + 2, 0);
for (int j = 0; j < m; j++) {
    int l, r;
    cin >> l >> r;
    d[l] += 1;
    d[r + 1] -= 1;
}
int cur = 0, ans = 0;
for (int i = 1; i <= n; i++) {
    cur += d[i];
    if (cur >= k) ans += 1;
}
cout << ans << "\n";
```

**Java: the same with `int[]`.**

```java
int[] d = new int[n + 2];
for (int j = 0; j < m; j++) {
    int l = in.nextInt(), r = in.nextInt();
    d[l] += 1;
    d[r + 1] -= 1;
}
int cur = 0, ans = 0;
for (int i = 1; i <= n; i++) {
    cur += d[i];
    if (cur >= k) ans += 1;
}
System.out.println(ans);
```

A new `int[]` in Java starts filled with 0, so no extra loop is needed. The coats never pass `m = 5 · 10^4`, and the answer never passes `n = 10^6`, so `int` is safe everywhere.

## Writing The Solution

If the example and the 2 marks are clear, this part is short. Sanity checks first:

- Does `d` have `n + 2` boxes, so that `d[r + 1]` with `r = n` is safe?
- Is the plus mark at `l` and the minus mark at `r + 1`, not at `r`?
- Does the walk start at plank 1 and stop at plank `n`, adding `d[i]` before the comparison?
- Is the comparison `>=`, "at least", and not `==`?
- Does the program print 0 when nothing counts?

[[code-tabs]]

All 5 programs read each range once and write 2 marks, then walk the fence once with a running sum and count the planks where it is at least `k`. Java reads the input with the `In` reader, because 10^5 numbers through `Scanner` would be slow. JavaScript uses an `Int32Array` for `d`, which starts filled with 0 and is faster than a plain array of 10^6 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch 4 volunteers turn into 8 marks, and then into coats.

[[visual:fence-dry-run]]

Each range changes only 2 boxes of `d`, no matter how long it is. The walk then turns the marks into coats `1 1 2 3 2 2 2 1 1 1`, and the 5 planks from 3 to 7 reach `k = 2`.

**Time complexity:** O(n + m). Reading the ranges and writing the marks is O(m), 2 writes each. The walk is O(n). For `n = 10^6` and `m = 5 · 10^4` that is about 1.1 · 10^6 steps, against 5 · 10^10 for painting plank by plank.

**Space complexity:** O(n) for the difference array. We never store the ranges themselves.

Interesting observations:

- **A difference array is the reverse of a prefix sum.** Prefix sums turn many values into fast range questions; a difference array turns many range updates into 1 final pass.
- **The cost of a range update no longer depends on its length.** A range of 1 plank and a range of 10^6 planks both cost 2 writes.
- **It works because we read only at the end.** If someone asked "how many coats on plank 7?" after every volunteer, we would need a different tool, like a Fenwick tree, which comes later in the course.
- **The minus mark sits on the first element outside the range.** That is why the array needs 1 extra box.

How we tested it:

- The brute force, which counts the ranges containing every plank, checked every small test.
- Tests where some planks get more than `k` coats catch `== k`.
- Tests with 1-plank ranges and with ranges that touch, where one ends at `r` and the next starts at `r + 1`, catch `d[r] -= 1`.
- Tests where ranges end at plank `n`, including `n = 10^6`, check the box `n + 1`.
- Tests with 5 · 10^4 volunteers who each paint over 90% of 10^6 planks make the painting loop take about 5 · 10^10 steps.
- Tests where the answer is 0 and tests where it is `n` check both ends of the output.

Common mistakes:

- Counting `cur == k` instead of `cur >= k`.
- Writing the minus mark at `d[r]` instead of `d[r + 1]`.
- Making `d` only `n + 1` boxes long, so `r = n` writes past the end.
- Forgetting to add `d[i]` before comparing, so the comparison sees the coats of plank `i - 1`.
- Painting plank by plank, which is O(n · m).

Related problems in this chapter: `bus-route-boarding` (the same 2 marks, but the amount added is the number of passengers), `salary-hike-rounds` (range updates with different amounts, then print every value), `festival-lights-on` (ranges again, with a different question at the end), and `meeting-room-peak` (half-open time ranges, and we want the largest running sum instead of a count).

Interview follow-ups:

- **What if each volunteer paints `c` coats instead of 1?** Write `d[l] += c` and `d[r + 1] -= c`. Nothing else changes. If `c` can be large, make `d` and the running sum 64-bit.
- **What if the question is "exactly `k` coats" or "between `a` and `b` coats"?** The walk is the same; only the condition changes. That is why it pays to read the condition carefully.
- **What if there are many questions "how many planks have at least `k` coats" for different `k`?** Walk once, count how many planks have each number of coats, then take suffix sums of those counts. Each question is then O(1).
- **What if the fence is 10^18 planks long?** An array of that size is impossible. Sort the 2m marks by position and walk only between them, adding the length of each gap where the counter is at least `k`.
- **What if the fence is a 2D wall?** Use a 2D difference array: 4 marks per rectangle, then 2D prefix sums. That is `carpet-layers-grid`.

**Revision card:** `d` has `n + 2` boxes; each range does `d[l] += 1` and `d[r + 1] -= 1`; walk `i = 1..n` with `cur += d[i]`; count `cur >= k`. O(n + m).

**A difference array lets every range update cost 2 writes: put the plus on the first element inside, the minus on the first element outside, and read the real values with 1 running sum at the end.**
