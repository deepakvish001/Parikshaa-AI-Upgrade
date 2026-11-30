## Problem

**For each question `l r` on a fixed list of `n` daily profits, print the first day in `l..r` with the lowest profit and the last day in `l..r` with the highest profit.**

```
Input:
8 5
5 -2 7 -2 7 3 7 0
1 8
3 5
6 6
1 3
4 8

Output:
2 7
4 5
6 6
2 3
4 7
```

Over all 8 days, the lowest profit is -2, on days 2 and 4; the first of them is day 2. The highest profit is 7, on days 3, 5 and 7; the last of them is day 7. So the 1st line is `2 7`. Days 3 to 5 hold 7, -2, 7: the lowest is on day 4 and the last 7 is on day 5. Day 6 alone is both the lowest and the highest. Days 1 to 3 hold 5, -2, 7: day 2 and day 3. Days 4 to 8 hold -2, 7, 3, 7, 0: day 4 and day 7.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Days are counted from 1.** Day 1 is the 1st number. Most languages count array places from 0, so we will convert at least once.
- **The answer is a day of the whole record.** If a question covers days 3 to 5 and the lowest is the 2nd of those days, the answer is day 4, not 2.
- **Ties are broken in 2 different ways.** For the lowest profit we want the **first** day; for the highest we want the **last** day. A single rule for both is a bug.
- **`l` can equal `r`.** Then the range has 1 day, and that day is both answers.
- **Profits can be negative.** The lowest profit can be below 0, and a range can be all losses.
- **The record never changes.** All questions are about the same `n` numbers.

The shape of the solution, before we know it:

```
read the profits -> for each question: look at days l..r, pick the first lowest and the last highest -> print 2 days
```

> **Note:** Before choosing an algorithm, multiply the limits. Here `n ≤ 2000` and `q ≤ 2000`. Looking at every day of every question costs at most `2000 · 2000 = 4 · 10^6` steps, which takes a few milliseconds. So the simple plan is fast enough, and the problem is really about getting the ties and the ranges right.

### Questions about the input

- How many days and questions? **Each up to 2000.**
- How big is a profit? **From -10^9 to 10^9.** An `int` holds that. We only compare profits; we never add them, so nothing overflows.
- Is `l ≤ r` always true? **Yes, and `1 ≤ l ≤ r ≤ n`.** Every range has at least 1 day.

### Questions about the output

- How many lines? **Exactly `q`, 1 per question**, each with 2 day numbers.
- Can the 2 days be in either order? **Yes.** The lowest can come after the highest, as in `3 2` below. We print the lowest's day first, always.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** profits 5, -2, 7, -2, 7, 3, 7, 0 and the 5 questions above → `2 7`, `4 5`, `6 6`, `2 3`, `4 7`.

**Why this example?** The lowest value -2 appears twice and the highest value 7 appears 3 times, so both tie rules are tested. In the question `3 5`, the last 7 sits exactly on day `r`, so a solution that stops 1 day early is caught. The question `6 6` has a single day.

**Example 2:** profits 9, 9, 9, 9 and questions `1 4`, `2 3` → `1 4` and `2 3`.

**Why this example?** Every day is both the lowest and the highest. The first lowest is day `l` and the last highest is day `r`, so the 2 answers are as far apart as possible. A solution with the same tie rule for both prints the same day twice.

**Example 3:** profits -1000000000, 1000000000, -1000000000 and questions `1 3`, `2 3` → `1 2` and `3 2`.

**Why this example?** It uses the extreme profits allowed. In `2 3`, the lowest is on day 3 and the highest on day 2, so the 1st number on the line is larger than the 2nd. A solution that sorts the 2 days, or prints positions inside the range, fails.

What did we do by hand? For each question we ran our eyes over days `l` to `r` once. We kept the lowest value seen so far and its day, and moved that day only when we saw something **strictly lower**. We kept the highest value and its day, and moved that day whenever we saw something **at least as high**. At the end we said the 2 days.

Observations:

- "First lowest" means: replace only on `<`. An equal value later does not replace the earlier day.
- "Last highest" means: replace on `≥`. An equal value later does replace, so the last copy wins.
- Each question needs 1 walk over its range. That is at most 2000 steps, and there are at most 2000 questions.

### Brute force

Let's first write something we are sure is correct, following the words of the statement directly.

```
for each question (l, r):
    low  = min of profit[d] for d in l..r
    high = max of profit[d] for d in l..r
    first = the smallest d in l..r with profit[d] == low
    last  = the largest d in l..r with profit[d] == high
    print first, last
```

This is clearly correct. It makes 4 passes over the range, so each question costs about `4 · (r - l + 1)` steps. In the worst case that is `4 · 2000 · 2000 = 1.6 · 10^7` steps. Even in Python that runs in well under a second. So here the brute force is not slow at all. We still keep it as the checker, because it is the most literal version of the rules.

### Optimal

Since the plain walk is fast enough, the "optimal" solution has the same O(n · q) bound. What we improve is the code: 1 library call per question, with the ties handled by the library. This chapter is about knowing what those calls return exactly.

**C++ has 3 calls for this.**

- `min_element(first, last)` returns an iterator to the **first** smallest element of `[first, last)`.
- `max_element(first, last)` returns an iterator to the **first** largest element.
- `minmax_element(first, last)` returns a pair: the **first** smallest and the **last** largest.

The 3rd one breaks ties exactly the way our question wants. That is not a coincidence of this problem; it is how the standard library defines `minmax_element`. So 1 call answers 1 question:

```cpp
auto [lo, hi] = minmax_element(a.begin() + l - 1, a.begin() + r);
int p = lo - a.begin() + 1;    // day of the first lowest
int t = hi - a.begin() + 1;    // day of the last highest
```

Day `d` is stored at index `d - 1`. So days `l..r` start at `a.begin() + l - 1`. The end iterator must point **1 past** the last day we want, and day `r` is at index `r - 1`, so the end is `a.begin() + r`. To turn an iterator back into a day, subtract `a.begin()` to get the index, and add 1.

Now the tempting wrong turn. Many people know `min_element` and `max_element` well and write the obvious pair:

```cpp
auto lo = min_element(a.begin() + l - 1, a.begin() + r);
auto hi = max_element(a.begin() + l - 1, a.begin() + r);
```

The first line is right: `min_element` gives the first smallest. Run the second line on Example 1, question `1 8`. The highest profit is 7, on days 3, 5 and 7. `max_element` returns the **first** of them, day 3. The code prints `2 3`. **But this gives the wrong answer!** The question asks for the last day with the highest profit, which is day 7. `max_element` and `minmax_element` disagree exactly on ties for the maximum.

> **Note:** Remember the tie rules of the 3 calls. `min_element`: first smallest. `max_element`: first largest. `minmax_element`: first smallest **and last largest**. If you need the last largest without `minmax_element`, search the range backwards: `max_element(make_reverse_iterator(end), make_reverse_iterator(begin))`, and turn the result back with `.base() - 1`.

The 2nd classic slip is the end of the range. Library ranges are half-open: `[first, last)` includes `first` and excludes `last`. Someone thinks "the range ends at day `r`, which is index `r - 1`" and passes `a.begin() + r - 1` as the end. Then day `r` is never looked at. In Example 1, question `3 5`, the range becomes days 3 and 4 only: profits 7 and -2. The highest is now on day 3, and the code prints `4 3` instead of `4 5`. The bug hides on many tests, because the extremes are often not on day `r`, and a range of 1 day is empty but happens to return its own start.

> **Note:** For days `l..r` (1-based) in a 0-based array, the iterator range is `a.begin() + l - 1` to `a.begin() + r`. The length of the range is `r - l + 1`, and `(a.begin() + r) - (a.begin() + l - 1)` is exactly that. Checking the length this way catches most off-by-one mistakes.

**Java has no `min_element` for arrays.** It has `Collections.min` and `Collections.max`, which work on any `Collection` and return the **value**, not a position. To get a position, we combine them with `List` methods:

```java
List<Integer> sub = list.subList(l - 1, r);   // days l..r, a view, no copy
Integer mn = Collections.min(sub);
Integer mx = Collections.max(sub);
int p = l + sub.indexOf(mn);       // indexOf: first copy
int t = l + sub.lastIndexOf(mx);   // lastIndexOf: last copy
```

`subList(from, to)` is also half-open: `from` included, `to` excluded. So days `l..r` are `subList(l - 1, r)`, the same pair of numbers as the C++ iterators. `indexOf` returns the first index of a value and `lastIndexOf` the last one, which matches our 2 tie rules.

There is a 3rd trap here, and it is a Java one. `indexOf` on a `subList` counts from the start of the **view**, not from the start of the whole list. Index 0 of the view is day `l`. If the code prints `sub.indexOf(mn) + 1`, it prints the place inside the range. On Example 1, question `3 5`, the view is 7, -2, 7. The lowest is at view index 1 and the last highest at view index 2, so that code prints `2 3`, while the right answer is `4 5`. The fix is to add `l`: view index `k` is day `l + k`. The bug is invisible on every question with `l = 1`, which is why it slips through quick tests.

> **Note:** `indexOf` and `lastIndexOf` compare with `equals`, so they work correctly on `Integer` values. But if you write your own loop over a `List<Integer>`, never compare 2 elements with `==`. `==` compares the objects, and Java reuses the same `Integer` object only for values from -128 to 127. For a profit like 1000, `sub.get(k) == mx` can be false even when the values are equal. Use `.equals`, or unbox to `int` first.

Why not `Arrays.stream(a, l - 1, r).min()`? It gives the value only, not the day, and starting a stream for each of 2000 questions is slow compared with a plain loop. In CP, plain loops and `Collections` calls on a list are the safer choice.

**Python.** The slice `s = a[l - 1:r]` holds days `l..r`, and `s[k]` is day `l + k`. `min(s)` and `max(s)` give the values. `s.index(mn)` gives the first index of the lowest, so the day is `l + s.index(mn)`. Python lists have no `lastIndexOf`, so we search the reversed slice: `s[::-1].index(mx)` counts from day `r` backwards, and the day is `r - s[::-1].index(mx)`. Each of these runs inside the interpreter in C, so 2000 questions of 2000 days take a fraction of a second.

**C and JavaScript.** Neither has a min-or-max-position call, so both do the 1-pass walk from our hand solution: start with day `l` for both answers, then for each later day `d`, move the lowest's day if `profit[d] < profit[lowest]` and move the highest's day if `profit[d] >= profit[highest]`. The `<` and `>=` are the 2 tie rules.

At these limits, all of this is O(r - l + 1) per question, and O(n · q) in total. If `n` and `q` were 10^5 each, `n · q = 10^10` would be far too slow, and we would need a structure that answers each question in O(1) or O(log n), such as a sparse table. That comes later in the course; here the simple call is the right tool.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does the range for days `l..r` start at index `l - 1` and end at index `r`, 1 past day `r`?
- Is the lowest the **first** copy and the highest the **last** copy?
- In C++, is it `minmax_element`, not `max_element`, for the highest?
- In Java, is `l` added to the `subList` index?
- Are the printed numbers days of the whole record, counted from 1?
- Is all output collected and printed once?

[[code-tabs]]

The C++ code reads the profits into a `vector<int>`, and for each question makes 1 call to `minmax_element` on the iterator range of days `l..r`, then turns both iterators into day numbers. The Java code keeps the profits in an `ArrayList<Integer>`, takes a `subList` view for each question, and uses `Collections.min`, `Collections.max`, `indexOf` and `lastIndexOf`. Both collect the output in 1 buffer, a `string` or a `StringBuilder`, and print it once. The Python version keeps the answers in the list `out` and joins them at the end.

## Testing / Reflection

Let's run the code on sample 1 and watch each question find its 2 days.

[[visual:stall-dry-run]]

Question `1 8`: the lowest is -2 and comes first on day 2; the highest is 7 and comes last on day 7. Question `3 5`: the lowest -2 is on day 4, and the last 7 is on day 5. Question `6 6`: day 6 is both. Question `1 3`: the lowest -2 is on day 2 and the highest 7 on day 3. Question `4 8`: the lowest -2 is on day 4 and the last 7 is on day 7. The output is `2 7`, `4 5`, `6 6`, `2 3`, `4 7`.

**Time complexity:** O(n · q). Each question walks its range a constant number of times, and a range has at most `n` days. With `n = q = 2000` that is a few times 4 · 10^6 steps, a few milliseconds in C++ and well under a second in Python.

**Space complexity:** O(n) for the profits. The `subList` in Java is a view and copies nothing; the Python slice copies at most `n` values per question, which is freed right after.

Interesting observations:

- **Multiply the limits before reaching for a clever structure.** `4 · 10^6` steps need no sparse table.
- **`minmax_element` is not just `min_element` plus `max_element`.** For the maximum it returns the last copy.
- **Half-open ranges are everywhere.** Iterators, `subList` and Python slices all exclude their end, so days `l..r` are always `l - 1` to `r`.
- **Positions inside a view are not positions in the list.** Add the start of the view back.

How we tested it:

- The brute force, which finds the values first and then the days, checked every small test.
- Tests where the highest value appears several times catch `max_element`.
- Tests with rising profits, where the highest is always on day `r`, catch an end iterator that stops 1 day early.
- Tests with `l > 1` on almost every question catch `subList` indexes printed without adding `l`.
- Tests where every profit is equal check that the answers are exactly `l` and `r`.
- Tests with profits at ±10^9 check that the values are read and compared without trouble.

Common mistakes:

- Using `max_element` when the last largest is asked.
- Passing `a.begin() + r - 1` as the end of days `l..r`.
- Printing an index inside the range instead of a day of the record.
- Printing 0-based indexes instead of days counted from 1.
- Comparing `Integer` objects with `==` in a hand-written Java loop.

Related problems in this chapter: `festival-total-sum` (another library call over a range, `accumulate`, where the trap is the type of the total) and `range-count-sorted` (many range questions, but where the limits force sorting and binary search).

Interview follow-ups:

- **What if `n` and `q` are 10^5?** Then O(n · q) is too slow. A sparse table answers "lowest value in `l..r`" in O(1) after O(n log n) preparation, and it can carry the day with the value, choosing the earlier day on a tie for the minimum and the later day on a tie for the maximum.
- **What if we want the last lowest and the first highest instead?** Flip the tie rules: replace on `≤` for the lowest and on `>` for the highest. In C++, call `min_element` with reverse iterators for the last lowest, and plain `max_element` for the first highest.
- **What if the record grows by 1 day after each question?** A `vector` can `push_back` in O(1) on average, and the walk per question stays the same. The answer for a range that ends at the newest day can also be kept up to date as each day arrives.
- **What if each question asks for the difference between the highest and the lowest profit?** That can reach `10^9 - (-10^9) = 2 · 10^9`, which does not fit in a 32-bit `int`. Use `long long` in C++ and `long` in Java.

**Revision card:** for "first position of the minimum and last position of the maximum" on days `l..r`, use C++ `minmax_element(a.begin() + l - 1, a.begin() + r)` and add 1 to each index. In Java, take `sub = list.subList(l - 1, r)`, then `l + sub.indexOf(Collections.min(sub))` and `l + sub.lastIndexOf(Collections.max(sub))`. With `n · q ≤ 4 · 10^6` this simple walk is enough. Watch for `max_element` giving the first largest, for an end iterator 1 short, and for indexes inside the view.

**Check the limits first, then let the library walk the range: minmax_element gives the first lowest and the last highest, as long as the range ends 1 past day r.**
