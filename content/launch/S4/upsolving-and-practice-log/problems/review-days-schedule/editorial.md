## Problem

**Given the days `d_1, ..., d_m` on which `m` mistakes were made, where each mistake comes back for review on days `d + 1`, `d + 3`, `d + 7` and `d + 21`, print every day that has at least 1 review, in increasing order, with the number of reviews on it. Print the number of such days first.**

```
Input:
3
2 6 4

Output:
9
3 1
5 2
7 2
9 2
11 1
13 1
23 1
25 1
27 1
```

The mistake of day 2 comes back on days 3, 5, 9 and 23. The one of day 6 comes back on 7, 9, 13 and 27, and the one of day 4 on 5, 7, 11 and 25. That is 12 reviews. Days 5, 7 and 9 each get 2 of them, so the calendar has 9 different days, not 12.

This is the schedule the chapter asks you to keep for your own mistake diary: a mistake is not done when you fix it once. You look at it again after 1 day, 3 days, 1 week and 3 weeks, and each look makes it stick a little more. The program here builds that calendar for a whole club.

## Understand The Problem

Let's not jump to code. A calendar task looks easy, and that is exactly when we skip details. Let's read the statement slowly and mark what decides the output.

- **Every mistake gives exactly 4 reviews.** The offsets are fixed: 1, 3, 7 and 21. So the total number of reviews is always `4m`.
- **Reviews of different mistakes can fall on the same day.** A day can collect reviews from several mistakes, and then it is printed once, with the total count.
- **Several mistakes can be made on the same day.** Then their reviews fall on exactly the same 4 days, and each of those days gets 1 review per mistake.
- **The input days are not sorted.** In Example 1, day 6 comes before day 4.
- **The output is sorted by day, increasing,** and starts with a line that says how many days follow.

The shape of the solution, before we know it:

```
read m days -> make 4 review days from each -> group equal days -> print the count, then "day count" in increasing order
```

So the real task hides in the middle step: **group equal values and count each group, in sorted order.** That is a classic shape, and it is worth noticing because it comes back in many problems: word counts, votes per candidate, sales per item.

> **Note:** Before writing anything, say the output format out loud on the smallest input. With 1 mistake on day 1, the answer is 5 lines: `4`, then `2 1`, `4 1`, `8 1`, `22 1`. If you can say that without hesitating, you know what every line means.

### Questions about the input

- How many mistakes? **From 1 to 2 · 10^4.** There is always at least 1.
- How large is a day? **From 1 to 10^9.**
- Can 2 mistakes share a day? **Yes.** The statement says so, and Example 2 shows it.
- Is the list sorted? **No.**
- How large is a review day? **At most `10^9 + 21`.** That fits in a 32-bit `int`, whose top is about `2.147 · 10^9`. No overflow here, but it is good to check, because the next question about days is about memory, not overflow.

### Questions about the output

- How many lines? **1 + `t`,** where `t` is the number of different review days.
- How large can `t` be? **At most `4m = 8 · 10^4`,** when no 2 reviews share a day.
- How small can `t` be? **At least 4.** The 4 reviews of 1 mistake are on 4 different days, so even when all mistakes share 1 day, 4 days are printed.
- How large can a count be? **At most `m`.** 1 mistake gives at most 1 review on a given day, because its 4 offsets are different.

Each short answer shapes the code. The day size rules out an array with 1 box per day. The count line means we must know `t` before we print the days, or build the lines first and count them.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand.

**Example 1:** days `2 6 4` → 9 days, with days 5, 7 and 9 at count 2.

**Why this example?** It has overlaps from different pairs of mistakes: days 2 and 4 meet on day 5 (`2 + 3 = 4 + 1`), days 4 and 6 meet on day 7, and days 2 and 6 meet on day 9 (`2 + 7 = 6 + 3`). And the input is not sorted. It is small enough to check in your head.

**Example 2:** days `10 10` → 4 days, each with count 2.

**Why this example?** It is the "same day" case. 2 mistakes on day 10 give 8 reviews on only 4 days. A solution that treats the diary as a set of days loses half of them.

**Example 3:** days `1000000000 999999994` → 7 days, with 1000000001 at count 2.

**Why this example?** The days are large. Any idea that keeps 1 box per day, like a counting array of size 10^6, breaks here. It also has an overlap at the top of the range: `999999994 + 7 = 1000000000 + 1`.

Let's start from index 0 on Example 1 and just list what happens:

- Mistake 0, day 2: reviews on 3, 5, 9, 23.
- Mistake 1, day 6: reviews on 7, 9, 13, 27.
- Mistake 2, day 4: reviews on 5, 7, 11, 25.

Now we have 12 numbers: `3 5 9 23 7 9 13 27 5 7 11 25`. The question is how many times each different number appears, in increasing order. By hand we would probably scan for the smallest, count it, cross it out, and repeat. That is the brute force in words.

Observations:

- **The offsets do not matter after the first step.** Once we have the 12 numbers, the task is only "count equal values". The 1, 3, 7, 21 are just how the numbers are made.
- **2 mistakes `a < b` share a review day only when `b - a` is a difference of 2 offsets:** 2, 4, 6, 14, 18 or 20. For example `a + 21 = b + 7` when `b - a = 14`. This explains the overlaps, and it gives us good hand-made tests.
- **A day can get reviews from up to 4 different mistakes at once:** day 30 gets reviews from mistakes on days 29, 27, 23 and 9.
- **The output must be sorted.** So any method has to put the days in order at some point.

### Brute force

The plain way: build the list of all `4m` review days. Then, for every different day, in increasing order, count how many times it is in the list by scanning the whole list.

```
reviews = []
for each day x in d: append x + 1, x + 3, x + 7, x + 21
lines = []
for each different value v in reviews, smallest first:
    c = 0
    for each r in reviews: if r == v: c = c + 1
    add the line "v c"
print the number of lines, then the lines
```

It is clearly correct: every different review day is printed once, in order, with the exact number of times it appears. This is our `brute.py`, and it checks the small tests.

How slow is it? The list has `4m` values, up to `8 · 10^4`. In the worst case all of them are different, so there are `8 · 10^4` different days, and each one scans `8 · 10^4` values: **about 6.4 · 10^9 comparisons.** That is far too slow for 1 second in C++, and hopeless in Python. Even worse, "every different value, smallest first" itself needs a sort, which is a hint about the real solution.

### Optimal

What does sorting give us? Look at Example 1 again. Sorted, the 12 review days are:

```
3 5 5 7 7 9 9 11 13 23 25 27
```

**Equal days now stand next to each other.** Each different day is a run of equal values, and the length of the run is its count. So 1 walk from left to right, remembering the current day and how many times we have seen it, gives every count in increasing order. No second scan is needed.

The walk:

```
day = days[0], cnt = 1
for i = 1 to 4m - 1:
    if days[i] == day: cnt = cnt + 1
    else: save "day cnt"; day = days[i]; cnt = 1
save "day cnt"          // the last run
```

Let's run it from index 0 on the sorted list:

- `i = 0`: `day = 3`, `cnt = 1`.
- `i = 1`: 5 is new. Save `3 1`. Now `day = 5`, `cnt = 1`.
- `i = 2`: 5 again, `cnt = 2`.
- `i = 3`: 7 is new. Save `5 2`. `day = 7`, `cnt = 1`.
- `i = 4`: 7 again, `cnt = 2`.
- `i = 5`: 9 is new. Save `7 2`. `day = 9`.
- `i = 6`: 9 again, `cnt = 2`.
- `i = 7` to `i = 11`: 11, 13, 23, 25 and 27 are each new. Save `9 2`, `11 1`, `13 1`, `23 1`, `25 1`.
- After the loop: save the last run, `27 1`.

We saved 9 lines, so we print `9` and then the lines. That matches the expected output.

**Why is it correct?** After sorting, all copies of a value are in 1 block, because any value between them would have to be equal to them. The walk starts a new block exactly when the value changes, so every block is saved once, with its exact length. Blocks come out in increasing order because the array is sorted.

Now the tempting wrong turns. Each of them is a real mistake, and each one belongs in a mistake diary under a category.

The first wrong turn is the **counting array**. Counting sort is the fastest way to count small values: make an array `cnt` with 1 box per day, do `cnt[x + 1]++` and so on, then walk the array from left to right. It even prints in order for free. It feels perfect, and on Example 1 it works. **But this gives the wrong answer, or crashes!** Days go up to 10^9 + 21. An array of 10^9 `int`s is 4 GB, far over the 256 MB limit. A learner who reads the limit as 10^6 makes an array of size about 10^6, and Example 3 then writes outside it: in Java that is an `ArrayIndexOutOfBoundsException`. The lesson: a counting array needs small values, not just few values. Here we have few values (8 · 10^4) but they are large. **Sort the values you have, not the range they live in.**

The second wrong turn is to **turn the diary into a set** of days, maybe to "clean it up" first. Example 2 shows why that fails: the set of `10 10` is just `{10}`, so we print count 1 instead of 2 for each day. 2 mistakes on the same day are 2 mistakes. When the statement says values can repeat, a set is a warning sign.

The third wrong turn is to count with a hash map (`unordered_map` in C++, `HashMap` in Java) and print it directly. The counting is right, and it is fast. **But the order is the map's own order,** which has nothing to do with increasing days. Hash maps are great at "how many times did I see x?" and bad at "in what order?". If you use one, copy its keys out and sort them before printing.

> **Note:** A sorted map does both jobs at once: `map<int, int>` in C++ or `TreeMap<Integer, Integer>` in Java keeps keys in increasing order, so `cnt[day]++` for all `4m` days, then iterating the map, is also a correct O(m log m) solution. Sorting a plain array is usually faster in practice, because it uses less memory and no tree nodes, but both pass here.

One more detail: the count line comes first. With the walk above, the simplest fix is to save the lines in a list (or a `StringBuilder`) and print the size first. Another way is to count the runs in a first pass (a run starts wherever `days[i] != days[i - 1]`), print that, then do the walk again and print as you go. Our C program does that.

**C++: 1 vector, 1 sort, 1 walk.**

```cpp
int m;
cin >> m;
vector<int> days;
for (int k = 0; k < m; k++) {
    int x;
    cin >> x;
    days.push_back(x + 1); days.push_back(x + 3); days.push_back(x + 7); days.push_back(x + 21);
}
sort(days.begin(), days.end());
vector<pair<int, int>> out;
int day = days[0], cnt = 1;
for (size_t i = 1; i < days.size(); i++) {
    if (days[i] == day) cnt++;
    else { out.push_back({day, cnt}); day = days[i]; cnt = 1; }
}
out.push_back({day, cnt});
cout << out.size() << "\n";
for (auto& [dd, c] : out) cout << dd << " " << c << "\n";
```

**Java: the same with an `int[]` and `Arrays.sort`.**

```java
int m = in.nextInt();
int[] days = new int[4 * m];
for (int k = 0; k < m; k++) {
    int x = in.nextInt();
    days[4 * k] = x + 1; days[4 * k + 1] = x + 3; days[4 * k + 2] = x + 7; days[4 * k + 3] = x + 21;
}
Arrays.sort(days);
StringBuilder body = new StringBuilder();
int lines = 0, day = days[0], cnt = 1;
for (int i = 1; i < days.length; i++) {
    if (days[i] == day) cnt++;
    else { body.append(day).append(' ').append(cnt).append('\n'); lines++; day = days[i]; cnt = 1; }
}
body.append(day).append(' ').append(cnt).append('\n');
lines++;
System.out.print(lines + "\n" + body);
```

`days[0]` always exists, because `m ≥ 1` gives at least 4 review days. If `m` could be 0, the walk would need a guard before reading `days[0]`.

## Writing The Solution

This is the blank-file problem of the chapter: the starter is empty, and you write the whole program, input to output. That is exactly what you do in a contest, so it is good practice to do it without a template. Sanity checks before you submit:

- Do you read `m`, then exactly `m` days?
- Does every mistake add exactly 4 days, with the offsets 1, 3, 7 and 21?
- Are the days sorted before the walk?
- Does the walk save the last run after the loop?
- Is the count line printed first, and does it equal the number of day lines?
- Does every line have the day first and the count second?
- Is the output fast? Up to `8 · 10^4` lines: build 1 string or use `StringBuilder`, not 1 `System.out.println` per line.

[[code-tabs]]

All 5 programs build the `4m` review days, sort them and count the runs. Python, C++ and Java collect the lines and print their number first. C counts the runs in a first pass so it can print as it goes. JavaScript uses a `Float64Array`, whose `sort()` compares numbers. A plain array's `sort()` without a compare function sorts as text, and would put 100 before 23.

## Testing / Reflection

Let's run the code on Example 1 and watch the walk count each run.

[[visual:review-calendar-dry-run]]

The 3 mistakes give 12 review days. After the sort, each new value starts a run and saves the one before it; each repeated value adds 1 to the current run. Days 5, 7 and 9 reach a count of 2, and the last run, day 27, is saved after the loop.

**Time complexity:** O(m log m). Building the list is `4m` steps, sorting `4m` values is O(m log m), and the walk is `4m` steps. For `m = 2 · 10^4` that is about `8 · 10^4 · 17 ≈ 1.4 · 10^6` comparisons, against 6.4 · 10^9 for the brute force.

**Space complexity:** O(m) for the review days and the output lines.

Interesting observations:

- **Sorting turns "group equal values" into "walk once".** This is the sort-then-group-runs pattern, and it works for any values that can be compared.
- **Few values is not the same as small values.** A counting array needs the second; sorting needs only the first.
- **Overlaps come from offset differences.** Mistakes 2, 4, 6, 14, 18 or 20 days apart share a review day. That is how the edge tests were made.
- **The schedule itself is a habit.** 1, 3, 7 and 21 days spread the reviews out: often at first, then rarely. That spacing is what makes a mistake stay fixed.

How we tested it:

- The brute force, counting every day by a full scan, checked every small test.
- Tests with days just above 10^6 and near 10^9 catch a counting array that is too small.
- Tests with many mistakes on the same few days catch a set of days.
- Large random tests catch a hash map printed in its own order.
- Pairs of mistakes 2, 4, 14, 18 and 20 days apart check that overlaps from every offset pair are merged.
- The largest outputs have `8 · 10^4` lines with no overlap at all, and the opposite extreme has only 4 lines, each with count 2 · 10^4.

Common mistakes, filed the way the chapter files them in a mistake log:

- **Misread:** a counting array of size about 10^6, because the limit on `d` was read as 10^6 instead of 10^9. It crashes on large days. (Our `wrong-small-calendar.java`.)
- **Edge case:** a set of days, which forgets that 2 mistakes can share a day. (Our `wrong-set-of-days.py`.)
- **Algorithm:** a hash map printed in its own order. The counts are right; the order is not. (Our `wrong-hash-order.cpp`.)
- Forgetting to save the last run after the loop, so the largest day disappears.
- Forgetting the count line, or printing `4m` there instead of the number of different days.

Related problems in this chapter: `mistake-category-counts` (counting a mistake log by category, with a fixed tie order), `practice-window-picks` (choosing practice problems in a rating band), and `reviews-due-queries` (the same reviews, but many questions "how many reviews fall on days l to r?").

Interview follow-ups:

- **What if the offsets are not fixed, but given as a list of `k` numbers?** Nothing changes except the size: `k · m` review days, sorted and grouped in O(km log(km)).
- **What if the days are small, say up to 10^6?** Then a counting array is the best tool: O(m + maxDay) and no sort. Knowing when it applies is the point.
- **What if you need only the busiest review day?** Keep the walk, but track the largest count instead of saving every line. Ties need a rule, like the earliest day.
- **What if new mistakes keep arriving and you must print the calendar after each one?** Then a sorted map (`map` or `TreeMap`) that you update with 4 insertions per mistake is the natural structure.
- **What if `m` is 10^7 and the output would not fit in memory?** Then you sort on disk or in chunks and merge, which is the same "sort, then walk the runs" idea at a larger scale.

**Revision card:** 4 review days per mistake; put all `4m` in 1 array; sort; walk once with `day` and `cnt`; save on every change and once after the loop; print the number of runs first. O(m log m).

**When a problem says "count each value and print them in order", sort first: equal values line up, and 1 walk does the rest.**
