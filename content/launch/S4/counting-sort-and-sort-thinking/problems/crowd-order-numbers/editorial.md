## Problem

**Given the item codes on `n` order slips, print all the codes ordered by how many slips each code has (more slips first), and on an equal count by the code itself (smaller first). Every code is printed once per slip.**

```
Input:
8
4 7 4 2 7 9 4 2

Output:
4 4 4 2 2 7 7 9
```

Code 4 is on 3 slips, so its 3 slips go on top. Codes 2 and 7 have 2 slips each, a tie, so the smaller code 2 goes first. Code 9 has 1 slip and goes to the bottom.

## Understand The Problem

Let's not jump to code. The output looks like a sort, but it is a sort by a number that is **not in the input**: the count of each code. So the problem has 2 parts, and it is worth naming them.

- **Part 1, counting:** for every different code, how many slips carry it. Nobody gives us these counts. We have to make them.
- **Part 2, ordering:** put the different codes in order by 2 keys. The first key is the count, **from high to low**. The second key, used only on a tie, is the code, **from low to high**.
- **Part 3, printing:** each code is printed as many times as its count, so the output has exactly `n` numbers, one per slip.

Here is Sample 1 as a count table:

| code | 2 | 4 | 7 | 9 |
|---|---|---|---|---|
| slips | 2 | 3 | 2 | 1 |

Sorted by count from high to low: 4 (3 slips), then 2 and 7 (2 slips each), then 9 (1 slip). The tie between 2 and 7 is broken by the code, so 2 comes before 7.

**Why would Mary want this order?** The stack on top tells her at a glance what sold most, and how much: the first block is the busiest item, and its height is its count. Keeping every slip, and not just 1 line per item, means the stack can still be checked against the cash box slip by slip. The tie rule keeps the stack the same every day for the same sales, so 2 people who stack the same slips get the same pile.

**Notice the 2 keys go in opposite directions.** The count is sorted high to low and the code low to high. That is the detail most solutions get wrong, and the reason a plain "sort descending" is not enough.

> **Note:** In an interview, say the full order in 1 sentence before writing code: "by count descending, then by value ascending, each value repeated count times". Then ask whether the values are compared as numbers. Here they are, so 9 comes before 10.

The shape of the solution, before we know it:

```
read n and a[1..n] -> count every code -> order the codes by (count desc, code asc) -> print each code count times
```

### Questions about the input

- How many slips? **From 1 to 2 · 10^5.**
- How big is a code? **From 1 to 10^9.** So a count array indexed by code is impossible: it would need `10^9` cells.
- Are the slips in any order? **No,** they come in the order the orders came in.
- Can a code repeat? **Yes.** That is the whole point.

### Questions about the output

- How many numbers? **Exactly `n`,** the same as the input, on 1 line.
- Are slips of 1 code kept together? **Yes,** all its slips stand in 1 block.
- What if all codes are different? **Every count is 1,** so the codes come out in increasing order.
- What if all codes are the same? **The output is the input,** `n` copies of that code.
- Is the output unique? **Yes.** The 2 keys decide the order of every pair of different codes.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some examples by hand.

**Example 1:** Sample 1, `4 7 4 2 7 9 4 2` → `4 4 4 2 2 7 7 9`.

**Why this example?** It has a clear winner (4 with 3 slips), a tie between 2 codes (2 and 7), and a code with a single slip. The input order is mixed, so the slips of 1 code are not together at the start.

**Example 2:** `10 9 10 9 100 3` → `9 9 10 10 3 100`.

**Why this example?** It has 2 ties, and both are between codes of different lengths. As numbers, 9 is smaller than 10 and 3 is smaller than 100. As text, `"10"` comes before `"9"` and `"100"` before `"3"`, because text is compared from the first character. A solution that never turns the codes into numbers fails here.

**Example 3:** `1 2 2 3 3 3` → `3 3 3 2 2 1`.

**Why this example?** The more frequent code is also the larger one, so the answer is the reverse of plain sorted order. A solution that sorts by the code alone, or that forgets which key comes first, is caught.

**Example 4:** `5` → `5`.

**Why this example?** The smallest case: 1 slip, 1 code, count 1. Loops that look at "the next slip" must not run off the end.

Let's start from index 0 and do Example 1 by hand. First the counts. Walk the slips and keep a tally:

- slip 1, code 4: tally 4 → 1.
- slip 2, code 7: tally 7 → 1.
- slip 3, code 4: tally 4 → 2.
- slip 4, code 2: tally 2 → 1.
- slip 5, code 7: tally 7 → 2.
- slip 6, code 9: tally 9 → 1.
- slip 7, code 4: tally 4 → 3.
- slip 8, code 2: tally 2 → 2.

So the groups are `(code 4, 3 slips)`, `(code 7, 2)`, `(code 2, 2)`, `(code 9, 1)`. Order them: the largest count first, 4. Then a tie at 2 slips between 7 and 2: the smaller code, 2, then 7. Then 9. Print each code as many times as its count: `4 4 4 2 2 7 7 9`.

Observations:

- **The counts are the first key, so they must exist before any ordering.** Counting is a separate step.
- **Only the different codes need to be ordered.** If there are `g` different codes, the second step sorts `g` groups, not `n` slips. `g` can be as large as `n` (all different) or as small as 1.
- **The tally by hand is a frequency table.** In code it can be a hash map from code to count, or something even simpler, as we will see.
- **Printing is just expanding each group.** A group `(code, count)` becomes `count` copies of the code.

**A wrong turn first.** It is tempting to sort the slips by code and print them: `2 2 4 4 4 7 7 9`. All the slips of 1 code end up together, which looks like grouping. **But this gives the wrong answer!** The answer starts with the 3 slips of 4, not the 2 slips of 2. Sorting by the code puts the groups in code order; the problem wants them in count order. **Lesson: grouping and ordering are 2 different jobs. A sort by value groups equal values, but the order of the groups must come from the key the problem asks for.**

Still, that wrong turn has something useful in it. Look again at `2 2 4 4 4 7 7 9`: the equal codes stand next to each other in **runs**. The length of each run is the count of that code. So sorting the codes is a way to count them, without any hash map.

### Brute force

The plainest correct idea follows the definition directly. For every slip, count how many slips have the same code by scanning them all. Then sort the slips by the pair `(-count, code)`:

```
for each slip i:
    cnt[i] = number of slips j with a[j] == a[i]
sort the slips by (-cnt[i], a[i])
print the codes in that order
```

Why `-cnt[i]`? Sorting the pair puts small first parts first. A count of 3 becomes -3, which is smaller than -2, so the code with 3 slips comes before the one with 2. That turns "count from high to low" into an ordinary increasing sort, while the code, the second part, stays increasing. Slips of the same code have the same pair, so they end up next to each other.

It is clearly correct. How slow is it? Counting does `n` steps for each of the `n` slips: `n²` steps. At `n = 2 · 10^5` that is `4 · 10^10` comparisons. In our tests the C++ version runs more than 16 seconds against a limit of 1 second. It is a good checker for small tests.

Where is the waste? Every slip of code 4 counts the 4s again from scratch. The count of a code only needs to be found once, and sorting the codes finds all the counts in 1 pass over the runs.

### Optimal

Sort once to count, then sort the groups.

**Step 1: sort the codes.** Now equal codes stand in runs.

**Step 2: cut the runs into groups.** Walk the sorted list with 2 indexes. `i` is where a run starts. Move `j` forward while `a[j] == a[i]`. The run is `a[i..j - 1]`, its count is `j - i`, and its code is `a[i]`. Save the group, then set `i = j` and repeat.

**Step 3: sort the groups.** By count from high to low, and on an equal count by code from low to high. Store each group as `(-count, code)` and the default pair order does exactly this.

**Step 4: print.** For each group in order, print its code `count` times.

Let's walk Example 1. Sorted: `2 2 4 4 4 7 7 9`.

| run | indexes | code | count | stored as |
|---|---|---|---|---|
| 1 | 0..1 | 2 | 2 | (-2, 2) |
| 2 | 2..4 | 4 | 3 | (-3, 4) |
| 3 | 5..6 | 7 | 2 | (-2, 7) |
| 4 | 7..7 | 9 | 1 | (-1, 9) |

Sorting the stored pairs: `(-3, 4) (-2, 2) (-2, 7) (-1, 9)`. Print: 4 three times, 2 twice, 7 twice, 9 once: `4 4 4 2 2 7 7 9`.

And Example 2, `10 9 10 9 100 3`. Sorted as numbers: `3 9 9 10 10 100`. Runs: `(-1, 3) (-2, 9) (-2, 10) (-1, 100)`. Sorted: `(-2, 9) (-2, 10) (-1, 3) (-1, 100)`. Print: `9 9 10 10 3 100`. The code is compared as a number inside the pair, so 9 is before 10 with no extra care.

**Why sort to count, and not a hash map?** Both work. A hash map (`unordered_map` in C++, `HashMap` in Java, `dict` in Python) counts in `O(n)` on average, and then you still sort the `g` groups. Sorting the codes first costs `O(n log n)`, the same as the group sort in the worst case, so the total is `O(n log n)` either way. Sorting has 2 small advantages here: it needs no extra structure, and its running time does not depend on how well a hash function spreads the codes. It is also the idea of this chapter: after sorting, equal values are neighbours, and many questions about repeats become a walk over runs.

**A third way, with 2 sorts and stability.** There is a classic trick for sorting by 2 keys: sort by the **second** key first, then sort by the **first** key with a **stable** sort. The stable sort keeps the earlier order among items with an equal first key, so the second key survives as the tie-break. Here that means: sort the slips by code, then stable-sort them by count from high to low (each slip needs its code's count, which the runs give). Slips with equal counts keep their code order, so on a tie the smaller code stays first, and slips of the same code stay together. Python's `sorted` and C++'s `stable_sort` are stable. It works and it is good to know, because spreadsheets and databases sort by several columns exactly this way. But it sorts `n` slips twice, where the group method sorts `n` codes once and only `g` groups the second time, and it depends on a stability promise that is easy to lose. We use the groups.

**C++.**

```cpp
sort(a.begin(), a.end());
vector<pair<int, long long>> groups;   // (-count, code)
int i = 0;
while (i < n) {
    int j = i;
    while (j < n && a[j] == a[i]) j++;
    groups.push_back({-(j - i), a[i]});
    i = j;
}
sort(groups.begin(), groups.end());
for (auto &g : groups) {
    int c = -g.first;
    // print g.second, c times
}
```

The inner `while` moves `j` over 1 run, and then `i = j` jumps to the next run. Each index is visited once by `j`, so the whole walk is `O(n)` even though there are 2 loops.

**Java.**

```java
Arrays.sort(a);
final long B = 1000000001L;
long[] groups = new long[n];
int g = 0, i = 0;
while (i < n) {
    int j = i;
    while (j < n && a[j] == a[i]) j++;
    groups[g++] = (long) (n - (j - i)) * B + a[i];
    i = j;
}
long[] sortedGroups = Arrays.copyOf(groups, g);
Arrays.sort(sortedGroups);
for (long code : sortedGroups) {
    int c = n - (int) (code / B);
    long v = code % B;
    // print v, c times
}
```

Java has no fast pair type, so each group is packed into 1 `long`: `(n - count) * B + code`, with `B = 10^9 + 1`, larger than any code. A larger count gives a smaller `n - count`, so it sorts first. On an equal count, the code part decides, smaller first. The count comes back as `n - code / B` and the code as `code % B`. The largest value is about `2 · 10^5 · 10^9 = 2 · 10^14`, which fits in a `long` but not in an `int`, so the cast to `long` must come before the multiplication.

> **Note:** "Negate the key you want descending" is the standard trick for mixed directions. In C++ store `-count`; in Java pack `n - count`; in Python sort with `key=lambda g: (-g[0], g[1])`. Writing a comparator that returns `b.count - a.count` also works, but it is easy to flip the wrong one, and with a long chain of keys the negation is easier to read.

**A second wrong turn.** Someone writes the comparator "by count descending" and then, on autopilot, sorts the whole pair descending: in Java, sort `count * B + code` and walk the array from the end. On Example 1 that prints `4 4 4 7 7 2 2 9`. **But this gives the wrong answer!** On the tie between 2 and 7, the larger code came first. Reversing a sorted list reverses **every** key, not just the first one. **Lesson: when keys go in different directions, make each key's direction explicit. Reversing at the end is only correct when every key should be reversed.**

**Why is it correct?** After step 1 every code's slips form exactly 1 run, so step 2 makes exactly 1 group per different code, with its true count. Step 3 orders the groups by `(-count, code)`, which is exactly "count high to low, then code low to high", and no 2 groups have the same code, so the order is fully decided. Step 4 prints each code `count` times, so every slip appears once.

**Complexity boxes.** The brute force is `O(n²)`. Sorting the codes is `O(n log n)`, the walk over runs `O(n)`, sorting `g ≤ n` groups `O(g log g)`, and printing `O(n)`. Can it be `O(n)`? With a hash map for the counts and then a counting sort of the groups by count (counts are at most `n`, a small range), yes, on average. We look at that in the follow-ups. A count array indexed by the code itself is out, because codes go up to `10^9`.

## Writing The Solution

If the run table above is clear, the code is short. Sanity checks first:

- Is the list sorted **as numbers** before the runs are cut?
- Does the run loop stop at `j < n`, so the last run is saved?
- Is each group's count `j - i`, and its code `a[i]`?
- Does the group sort put the larger count first and, on a tie, the smaller code first?
- Is each code printed `count` times, so that the output has `n` numbers?
- In Java, is `(long) (n - count) * B + code` computed in `long`?

**About the input and output size.** The largest tests have `2 · 10^5` codes in the input and the same `2 · 10^5` in the output, about 800 KB each way. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and builds the output in 1 `string`. Java reads with the small `In` class (a `BufferedReader` and a `StringTokenizer`) and builds the line in a `StringBuilder`. In C++, converting a code to text once per group with `to_string` and then appending it `count` times saves work when a code repeats many times.

**Test it against the brute force.** The brute force counts by scanning and is obviously right. Random lists of up to 10 slips with codes from 1 to 3 have many ties, and lists that mix 1-digit and 2-digit codes like 9 and 10 check the number comparison. A loop that compares both outputs on such inputs finds a flipped tie or a forgotten repeat within a few tries.

[[code-tabs]]

The C++ and Java code follow the same steps: sort, cut the runs, sort the groups, print. The Python reference sorts the codes as integers and sorts the groups with the key `(-count, code)`. The C version packs the groups like Java and sorts them with `qsort`. JavaScript sorts the codes in a `Float64Array`, whose sort is numeric, unlike the plain array sort, which compares text by default.

## Testing / Reflection

Let's run the code on Sample 1. We watch the sorted codes split into runs, and then the groups go onto the stack in order.

[[visual:canteen-slips-dry-run]]

The sorted list `2 2 4 4 4 7 7 9` gives 4 runs. After the group sort, code 4 with 3 slips goes first, then 2 and 7 with 2 slips each, then 9. The stack is `4 4 4 2 2 7 7 9`.

**Time complexity:** `O(n log n)` for the 2 sorts, plus `O(n)` for the walk over runs and the printing. For `n = 2 · 10^5` that is a few million steps, against `4 · 10^10` for the brute force.

**Space complexity:** `O(n)` for the sorted codes, the groups and the output.

Interesting observations:

- **Sorting is a counting tool.** After a sort, equal values stand in runs, and a run's length is a count. No hash map needed.
- **The key you sort by may not be in the input.** Here it is the count, which has to be computed first.
- **2 keys, 2 directions.** Negate the key that goes high to low (`-count`), and a plain increasing sort does the rest.
- **Group first, expand last.** Sort `g` groups, not `n` slips, and only expand them into `n` numbers when printing.
- **Numbers are not text.** Read codes as integers; as text, `"10"` sorts before `"9"`.

**What the wrong solutions print.** On Sample 1, the solution that prints each code once gives `4 2 7 9`: the right order, but 4 numbers instead of 8. The solution with both keys descending gives `4 4 4 7 7 2 2 9`. On Sample 3, `10 9 10 9 100 3`, the solution that compares codes as text gives `10 10 9 9 100 3`, because `"10" < "9"` and `"100" < "3"` as text. And the brute force gives the right answer, but needs more than 16 seconds on the largest tests. Our hidden tests have codes like 9, 10, 99, 100, 999 and 1000 with equal counts, so the text comparison fails there even when the samples happen to pass.

How we tested it:

- The brute force, counting by scanning, checked every small test.
- 1 slip, 2 equal slips and 2 different slips test the smallest runs.
- All codes different check that every count is 1 and the codes come out increasing.
- All codes the same check a single group of `2 · 10^5` slips.
- Codes where the larger code is the more frequent one check the key order.
- Equal counts on codes of different lengths, like 99 and 100, catch comparing codes as text.
- Many codes with the same count catch a flipped tie-break.
- `2 · 10^5` slips catch the `O(n²)` counting.

Common mistakes:

- Printing each code once instead of once per slip.
- Sorting the groups by code only, or by count only.
- Reversing a fully sorted list, which also reverses the tie-break.
- Comparing codes as strings.
- Forgetting the last run because the loop ends before saving it.
- In Java, computing `(n - count) * B` in `int`, which wraps around.

Related problems in this chapter: `k-lightest-parcels-positions` (2 keys again, weight and position, both increasing), `dense-rank-scoreboard` (walking runs of equal scores after sorting) and `exam-marks-counting-sort` (when the values are small, a count array replaces the first sort).

Interview follow-ups:

- **Can you do it in `O(n)`?** Count with a hash map in `O(n)` on average. Counts are between 1 and `n`, so put the codes into buckets by count, bucket `c` for count `c`, and walk the buckets from `n` down to 1. Inside a bucket the codes still need ordering, so sort each bucket; the total stays `O(n log n)` in the worst case, but it is fast when there are few different codes.
- **What if only the top `k` codes by count are needed?** Count, then take the `k` best groups with a heap of size `k` in `O(g log k)`, or with `nth_element`.
- **What if ties should keep the order of first appearance instead?** Record the index of each code's first slip and use it as the second key, `(-count, firstIndex)`.
- **What if the codes were words, not numbers?** The same steps work with strings; sorting puts equal words in runs, and the tie-break becomes the dictionary order of the words.
- **What if the codes were small, say 1 to 1000?** Then a count array `cnt[1..1000]` replaces the first sort: 1 pass to count, and the groups are the codes with `cnt[v] > 0`, already in increasing code order. Only the sort by count is left, over at most 1000 groups.
- **What if the slips keep coming during the day?** Keep a hash map of counts and update it per slip; rebuild the order only when the stack is needed.

**Revision card:** sort the codes; cut runs into `(-count, code)` groups (Java: `(n - count) · B + code` as `long`); sort the groups; print each code `count` times; `O(n log n)`; never print once per code, never reverse the whole order, never compare codes as text.

**When the sort key is something you must count first, sort the raw values to make the counts appear as runs, and then sort the runs by the key you were asked for.**
