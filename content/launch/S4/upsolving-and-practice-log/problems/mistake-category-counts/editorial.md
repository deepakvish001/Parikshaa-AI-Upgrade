## Problem

**Given a mistake log of `n` lines, each with a day, a problem id and 1 of 5 categories, print every category that appears with its count, the most frequent first and ties in the fixed order `misread`, `edge-case`, `overflow`, `algorithm`, `typo`. Then print the category of the most recent mistake: the line with the largest day, and the later line if several share that day.**

```
Input:
6
3 P101 misread
5 P102 overflow
4 P103 misread
9 P104 algorithm
7 P105 overflow
8 P106 edge-case

Output:
misread 2
overflow 2
edge-case 1
algorithm 1
algorithm
```

`misread` and `overflow` both have 2 lines, and `misread` comes first in the fixed order. `edge-case` and `algorithm` have 1 each, and `edge-case` comes first. `typo` has none, so it is not printed. The largest day is 9, on line 4, so the last line of the output is `algorithm`, even though the log's last line is from day 8.

This is the monthly look at a mistake diary that the chapter recommends. The counts say what kind of mistake you make most, which is what you should practise next. The most recent mistake says what is still fresh.

## Understand The Problem

Let's not jump to code. The task has 2 parts, and each has its own small rule that is easy to get wrong. Let's take them apart.

**Part 1: the table.**

- **There are exactly 5 categories,** given in the statement in a fixed order. Every line has 1 of them.
- **Print each category that appears at least 1 time,** with its number of lines.
- **The largest count comes first.**
- **Equal counts are ordered by the fixed order,** not by the alphabet, and not by which one appeared first in the log. This is the rule that matters most, because ties are common when counts are small.
- **A category with count 0 is not printed.**

**Part 2: the most recent mistake.**

- **Most recent means the largest day,** not the last line. The statement warns us that members add old mistakes late, so the lines are not in day order.
- **If several lines have the largest day, the one written last wins.** Of 2 mistakes on the same day, the one written later in the log happened later.

The problem id is in the input, but neither part uses it. That is normal in real data: a log line has more fields than one question needs. We still have to read it, so that we do not mix up the fields.

The shape of the solution, before we know it:

```
read n lines -> count each category, track the largest day -> order the 5 categories -> print the non-zero ones, then the latest category
```

> **Note:** When a statement gives a fixed order for ties, copy that order into your code as an array, in exactly that order, and use the array index for comparisons. Then nobody, not even you at 2 a.m. in a contest, can mix it up with alphabetical order.

### Questions about the input

- How many lines? **From 1 to 2 · 10^4.** There is always at least 1.
- How large is a day? **From 1 to 10^9.** It fits in an `int`.
- Are the days sorted? **No.** That is the point of part 2.
- Can 2 lines have the same day? **Yes.** Then the later line is more recent.
- Can the same problem id appear 2 times? **Yes.** Each line is 1 mistake, and it counts once, even for the same problem.
- Can a category word be something else? **No.** It is always 1 of the 5 words, in small letters.

### Questions about the output

- How many lines? **Between 2 and 6:** 1 to 5 table lines, plus the last line.
- Can the table be empty? **No.** At least 1 line in the log means at least 1 category has a count of 1 or more.
- Can several outputs be right? **No.** The 2 tie rules fix everything.

Short questions, but each answer is a line of code: the zero check, the tie comparison and the `>=` on the day.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand.

**Example 1:** the 6-line log above → `misread 2`, `overflow 2`, `edge-case 1`, `algorithm 1`, then `algorithm`.

**Why this example?** It has 2 ties at different counts, so the fixed order is used 2 times. It has a category with 0 lines. And its largest day is not on the last line. A wrong idea in any of the 3 rules shows up here.

**Example 2:** 3 lines, `20 overflow`, `20 typo`, `15 overflow` → `overflow 2`, `typo 1`, then `typo`.

**Why this example?** The largest day, 20, is on 2 lines. The later of them, line 2, is the most recent, so the answer is `typo`. A program that keeps the first line with the largest day, with `>` instead of `>=`, prints `overflow`.

**Example 3:** 1 line, `1000000000 Z misread` → `misread 1`, then `misread`.

**Why this example?** The smallest log. It checks that a log with 1 line still prints 2 lines, and it uses the largest day and a 1-letter problem id.

Let's start from index 0 on Example 1 and keep 5 counters and the most recent line:

- Line 1: day 3, `misread`. Counters: misread 1. Most recent: day 3, misread.
- Line 2: day 5, `overflow`. overflow 1. Day 5 is larger, so most recent: day 5, overflow.
- Line 3: day 4, `misread`. misread 2. Day 4 is smaller than 5, no change.
- Line 4: day 9, `algorithm`. algorithm 1. Day 9 is larger: most recent is algorithm.
- Line 5: day 7, `overflow`. overflow 2. No change.
- Line 6: day 8, `edge-case`. edge-case 1. Day 8 is smaller than 9, no change.

The counters in the fixed order are `2 1 2 1 0`. Now the order: the largest count is 2, held by misread (position 0) and overflow (position 2). Position 0 first. Then count 1: edge-case (position 1) and algorithm (position 3). Then typo, with 0, is skipped. The last line is `algorithm`.

Observations:

- **5 counters are all the memory the table needs.** We never need to keep the log.
- **The order is a sort of 5 items by 2 keys:** count, largest first, then position, smallest first.
- **The most recent line is a running maximum** over the days, with a tie rule.
- **Both parts can be done in the same single pass over the log.**

### Brute force

The plain way keeps the whole log and asks each question separately.

```
read all n lines into a list
for each category c in the fixed order:
    count[c] = number of lines whose category is c      // 1 full scan per category
repeat 5 times:
    pick the not-yet-printed category with the largest count
    (on a tie, the one that comes first in the fixed order)
    if its count > 0: print it with its count
find the line with the largest (day, line number)       // 1 more scan
print its category
```

This is our `brute.py`. It is clearly correct, because each rule is written out on its own: a scan per category gives the exact count, picking the largest remaining 5 times gives the table order (the strict "larger" keeps the earlier category on a tie), and the largest pair `(day, line number)` is exactly "largest day, then the later line".

How slow is it? 5 scans of `n` lines for the counts, 25 small steps for the order, and 1 more scan: about `6n` steps, `1.2 · 10^5` for the largest log. **That is fast enough.** Here the brute force is not too slow; it is just longer than it needs to be, and it keeps the whole log in memory. In a contest, an O(n) brute force that you trust is a fine submission. The cleaner version below is what you would write in an interview, and it shows the 2 tools the problem is about: a counter array indexed by category, and a running maximum.

### Optimal

1 pass is enough. For each line:

1. Find the position `c` of its category in the fixed order, and add 1 to `cnt[c]`.
2. If its day is **at least** the best day so far, it becomes the most recent mistake.

Why `>=`? Lines come in the order they were written. When a later line has the same day as the best one, it was written later, so it is more recent, and it must replace the best. With `>` the first line of that day would stay. Example 2 is exactly this case.

After the pass, sort the 5 positions `0, 1, 2, 3, 4` by count, largest first, and on equal counts by position, smallest first. Then print the ones with a count above 0, and finally the latest category.

Let's check the sort on Example 1. The counts by position are `cnt = [2, 1, 2, 1, 0]`. Sorting the positions by `(-cnt, position)` gives the keys `(-2, 0)`, `(-1, 1)`, `(-2, 2)`, `(-1, 3)`, `(0, 4)`, and in order: `(-2, 0)`, `(-2, 2)`, `(-1, 1)`, `(-1, 3)`, `(0, 4)`. That is misread, overflow, edge-case, algorithm, typo. typo has 0 and is skipped. Correct.

**Why is it correct?** Every line adds exactly 1 to the counter of its own category, so each counter ends as the number of lines of that category. The sort key puts larger counts first and, for equal counts, the smaller position, which is the earlier category in the fixed order. For part 2, after each line the pair (best day, latest) holds the most recent line among those read so far: a new line replaces it exactly when its day is larger, or equal (then it is later). By induction this holds after the last line too.

Now the tempting wrong turns. Each is a real mistake, and each fits a category of the very log we are counting.

The first wrong turn is to count in a dictionary keyed by the word and then sort the entries by `(-count, name)`. That is the usual Python habit for "sort by count, then by name", and on many logs it is right. **But this gives the wrong answer!** On Example 1 it prints `algorithm 1` before `edge-case 1`, because "a" comes before "e" in the alphabet. The statement asked for the fixed order, where `edge-case` is second and `algorithm` is fourth. The lesson: "ties by name" is a habit, not a rule. Read which tie order the statement wants. In the mistake log, this one is a **misread**.

The second wrong turn is to print all 5 categories, because the 5 counters are right there. On Example 1 this prints a 5th line `typo 0` that should not be there. Zero cases are the classic **edge case**: the code is right for every category that appears and wrong for the one that does not.

The third wrong turn is to take the most recent mistake from the last line, because "recent" sounds like "last". On Example 1 that is `edge-case` from day 8, but day 9 is later. The statement told us that old mistakes are added late. This is a **misread** again: the code does what the programmer thought the statement said.

> **Note:** Which category does a bug like `>` instead of `>=` belong to? Here it is an **edge case**: the code is right whenever the largest day is unique, and wrong only on a tie. Filing a bug under the right category is part of the habit; the categories tell you which check to add to your pre-submit list.

How do we find the position of a category? There are 3 easy ways: compare the word with each of the 5 names (a loop of at most 5 steps), use a small map from word to position, or in Python `CATS.index(cat)`. With 5 names, all are O(1) per line.

**C++: a fixed array of names, 5 counters, and a sort of 5 positions.**

```cpp
const string CATS[5] = {"misread", "edge-case", "overflow", "algorithm", "typo"};
int cnt[5] = {0, 0, 0, 0, 0};
int bestDay = 0;
string latest;
for (int k = 0; k < n; k++) {
    int day;
    string id, cat;
    cin >> day >> id >> cat;
    int c = 0;
    while (CATS[c] != cat) c++;
    if (day >= bestDay) { bestDay = day; latest = cat; }
    cnt[c]++;
}
int order[5] = {0, 1, 2, 3, 4};
sort(order, order + 5, [&](int a, int b) {
    if (cnt[a] != cnt[b]) return cnt[a] > cnt[b];
    return a < b;
});
for (int c : order)
    if (cnt[c] > 0) cout << CATS[c] << " " << cnt[c] << "\n";
cout << latest << "\n";
```

The comparator says "a before b" only when `a` has the larger count, or the same count and the smaller position. It never says both "a before b" and "b before a", which `sort` needs.

**Java: the same with an `Integer[]` and a comparator.**

```java
String[] CATS = {"misread", "edge-case", "overflow", "algorithm", "typo"};
int[] cnt = new int[5];
int bestDay = 0;
String latest = "";
for (int k = 0; k < n; k++) {
    int day = in.nextInt();
    String id = in.next();
    String cat = in.next();
    int c = 0;
    while (!CATS[c].equals(cat)) c++;
    if (day >= bestDay) { bestDay = day; latest = cat; }
    cnt[c]++;
}
Integer[] order = {0, 1, 2, 3, 4};
Arrays.sort(order, (a, b) -> cnt[a] != cnt[b] ? Integer.compare(cnt[b], cnt[a]) : Integer.compare(a, b));
StringBuilder out = new StringBuilder();
for (int c : order) if (cnt[c] > 0) out.append(CATS[c]).append(' ').append(cnt[c]).append('\n');
out.append(latest).append('\n');
System.out.print(out);
```

In Java, compare strings with `equals`, never with `==`: `==` asks whether 2 references point to the same object, and a word read from the input is a new object. `Arrays.sort` with a comparator needs `Integer[]`, not `int[]`, which is why `order` is boxed. With only 5 items that costs nothing.

There is also a shorter trick: start from the positions in the fixed order and use a **stable** sort by count alone (`stable_sort` in C++, `Arrays.sort` on objects in Java, `sorted` in Python). A stable sort keeps equal items in their old order, which is already the fixed order. Both ways are fine; the explicit second key says the rule out loud.

## Writing The Solution

The code is short, so the sanity checks are about the 3 rules:

- Is the array of names in exactly the statement's order?
- Does every line add 1 to exactly 1 counter?
- Is the day compared with `>=`, so a later line wins a tie?
- Is the sort key (count descending, position ascending)?
- Are categories with count 0 skipped?
- Is the last line printed even when the table has only 1 line?
- Do you read the problem id, even though you do not use it, so the fields stay in step?

[[code-tabs]]

All 5 programs make 1 pass over the log with 5 counters and a running most recent line. Python, C++, Java and JavaScript sort the 5 positions with a 2-key comparison; C picks the largest remaining counter 5 times with a strict `>`, which keeps the earlier position on a tie. Java reads words with `in.next()` from the `In` reader.

## Testing / Reflection

Let's run the code on Example 1 and watch the counters grow and the table come out in order.

[[visual:category-tally-dry-run]]

The 6 lines fill the counters to `2 1 2 1 0`. The most recent mistake changes on lines 1, 2 and 4, and then stays at algorithm on day 9. The sort puts the 2 categories with count 2 first, misread before overflow, then edge-case before algorithm, and skips typo.

**Time complexity:** O(n). Each line costs at most 5 string comparisons, and the sort of 5 items is constant. For `n = 2 · 10^4` that is about `10^5` steps.

**Space complexity:** O(1) besides the input: 5 counters, 1 day and 1 word.

Interesting observations:

- **A fixed set of labels means a fixed-size counter array.** Map each label to its index once, and the rest is arithmetic.
- **The tie order is data.** Put it in an array, and the array index is the tie-breaker.
- **"Most recent" is a running maximum with `>=`.** The operator carries the tie rule, exactly as in many "first or last best" problems.
- **The brute force is fine here.** Not every problem has a slow brute force; the value of a brute force is that you trust it.

How we tested it:

- The brute force, with 1 scan per category and a separate scan for the most recent line, checked every small test.
- Tests where 2, 3 or all 5 categories tie catch alphabetical tie breaking.
- Tests where only 1, 2 or 3 categories appear catch printed zero lines.
- Tests where the largest day is on the first line, or in the middle, catch "the last line is the most recent".
- Tests with days only from 1 to 3 have many ties on the largest day and catch `>` instead of `>=`.
- The largest tests have `2 · 10^4` lines with 10-character ids.

Common mistakes, filed by category:

- **Misread:** ties in alphabetical order instead of the fixed order. (Our `wrong-alpha-ties.py`.)
- **Edge case:** printing categories with count 0. (Our `wrong-zero-lines.cpp`.)
- **Misread:** the last line as the most recent mistake. (Our `wrong-last-line.java`.)
- **Edge case:** `>` instead of `>=` on the day, so the first of several lines with the largest day wins.
- Comparing strings with `==` in Java, so no category ever matches.

Related problems in this chapter: `review-days-schedule` (when each logged mistake comes back for review), `practice-window-picks` (choosing the next problems to practise), and `weakest-category-in-days` (the most frequent category, but for many ranges of the log at once).

Interview follow-ups:

- **What if the categories are not fixed, but any word?** Use a hash map from word to count, then sort the entries. The tie rule must then be given some other way, like first appearance in the log or the alphabet.
- **What if you need the most frequent category among the last `k` lines only?** Keep the counters for a sliding window: add the new line, remove the line that leaves.
- **What if many questions ask about different ranges of lines?** Keep 1 prefix-count array per category; each range is then 5 subtractions. That is `weakest-category-in-days`.
- **What if 2 lines can have the same day and you want the earliest written as the most recent?** Change `>=` to `>`. The whole tie rule is that 1 character.
- **What if the log is huge and arrives as a stream?** This solution already works on a stream: it never keeps the log.

**Revision card:** names in a fixed-order array; `cnt[5]`; 1 pass: `cnt[c]++`, and `day >= bestDay` updates the latest; sort the 5 positions by (count descending, position); print counts above 0, then the latest. O(n).

**When a problem fixes a tie order, store it as an array and compare indexes; when it asks for the most recent, read the dates, not the line numbers.**
