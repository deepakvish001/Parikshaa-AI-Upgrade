## Problem

**Read an unsorted log of water changes per minute, find the highest level and its earliest minute, and answer "what was the level just after minute `x`?" for many `x`.**

```
Input:
6 4
30 500
10 200
30 -300
20 400
10 100
40 -600
25
5
40
30

Output:
900 30
700
0
300
900
```

Put the lines in time order. Minute 10 brings 200 + 100 = 300 litres. Minute 20 brings 400, so the level is 700. Minute 30 brings 500 and takes 300, a net 200, so the level is 900. Minute 40 takes 600, so the level ends at 300. The highest level is 900, just after minute 30. Minute 25 has no line, so the level after it is the level after minute 20, which is 700. Minute 5 is before the log starts, so the level is 0.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The log is not in time order.** The line for minute 30 can come before the line for minute 10. The level is about time, not about the position of a line in the input.
- **Several lines can share a minute.** All of them happen together. So for each minute we only care about the sum of its changes. In sample 1, minute 30 has +500 and -300, and the tank simply goes up by 200.
- **The level starts at 0 and never drops below 0.** This is a promise about the input. We do not have to check it.
- **The peak is measured just after a minute of the log.** We look at the level after all the lines of a minute are applied. The level "in the middle" of a minute does not exist.
- **Ties go to the earliest minute.** If the level 700 appears after minute 5 and again after minute 12, we print 5.
- **A question `x` can be any minute.** It may be a minute of the log, a minute between 2 log minutes, or a minute before the first one. The answer is the sum of every change with `t ≤ x`.

The shape of the solution, before we know it:

```
read the log -> group it by minute, in time order -> running total -> answer the questions
```

> **Note:** The words "the level just after minute `x`" hide a search. If `x` is not a minute of the log, we need the **last minute at or before `x`**. That is a "floor" search on sorted keys, and it is exactly what an ordered map gives in O(log n).

### Questions about the input

- How many lines and questions? **Each up to 4 · 10^4.**
- How big is a minute? **From 1 to 10^6.** It fits in an `int`.
- How big is a change? **Up to 10^6 litres in or out.** 1 change fits in an `int` too.
- How big can the level get? This is the trap. 4 · 10^4 lines of +10^6 litres make 4 · 10^10 litres. A 32-bit `int` stops at 2147483647, which is about 2.1 · 10^9. So the level needs `long long` in C++ and `long` in Java. The tests really do reach about 2.7 · 10^10.

### Questions about the output

- How many lines? **1 + `q`.** First the peak line with 2 numbers, then 1 number per question, in the order of the questions.
- Can an answer be 0? **Yes.** Before the first minute, or after minutes whose changes cancel out.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 6 lines and 4 questions above → `900 30`, then `700 0 300 900`.

**Why this example?** The log is shuffled, minute 10 and minute 30 have 2 lines each, and minute 30 mixes a + and a - line. The 4 questions cover a minute between 2 log minutes (25), a minute before the log (5), the last minute (40) and the peak minute (30). A solution that reads the lines in input order prints `900 10` here, as we will see.

**Example 2:** `5 700`, `9 -700`, `9 700`, `12 -200`, `12 200`, questions 4, 9 and 1000000 → `700 5`, then `0 700 700`.

**Why this example?** The level 700 is reached just after minute 5, again after 9, and again after 12. The answer must be the earliest, 5. It also shows a minute whose lines cancel out: minute 9 goes down by 700 and up by 700 at the same moment, so the level never really drops to 0.

**Example 3:** 1 line `1000000 1000000`, questions 999999 and 1000000 → `1000000 1000000`, then `0 1000000`.

**Why this example?** It uses the largest minute and the largest change. The question 999999 is exactly 1 minute before the only line, so the answer is still 0.

What did we do by hand? First we **sorted the lines by minute** in our head. Then we **merged the lines of the same minute** into 1 number. Then we **walked the minutes from left to right** and kept a running total. For a question, we found the last minute at or before `x` and read the total there.

Observations:

- After grouping, each minute has 1 net change. The level after a minute is a prefix sum of these net changes in time order.
- The peak is the largest prefix sum. "Earliest on a tie" means we only replace the best when the new total is **strictly** bigger.
- A question needs the prefix sum at the last minute `≤ x`. If there is no such minute, the answer is 0.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
for each different minute m of the log, in increasing order:
    level = sum of d over all lines with t <= m
    if level > best: best = level, best_minute = m
for each question x:
    print the sum of d over all lines with t <= x
```

This is clearly correct, because every answer adds up exactly the lines the statement talks about. But each sum walks all `n` lines. With 4 · 10^4 minutes and 4 · 10^4 questions, that is about `4 · 10^4 · (4 · 10^4 + 4 · 10^4) = 3.2 · 10^9` steps. Far too slow. We keep it as a checker for small tests.

There is a faster-looking shortcut that many people try first. Just walk the lines in the order they arrive, keep 1 running total, and remember the biggest total and the minute of that line. Let's try it on Example 1. The totals after each line are 500, 700, 400, 800, 900, 300. The biggest is 900, after the line `10 100`, so it prints `900 10`. **But this gives the wrong answer!** The tank never held 900 litres at minute 10. At minute 10 it held 300. The running total in input order mixes minutes from the future with minutes from the past, so it does not describe the tank at any real moment.

The same shortcut also fails without any shuffling. In Example 2 the lines `9 -700` and `9 700` belong to 1 minute. Walking them one by one gives a total of 0 in the middle of minute 9. That level never existed, because both changes happen together. Here it does not change the peak, but a minute with `+500` then `-500` would show a fake peak of 500.

So we really need 2 things: the lines in **time order**, and the lines of one minute **added together** before we look at the level.

> **Note:** A plain sort of the lines by minute also works: after sorting, walk the array and close a minute only when the next line has a different minute. The C reference does exactly that. A sorted map does the grouping and the sorting in 1 step, and it gives the floor search for the questions for free.

### Optimal

Here is the plan with an ordered map.

```
level = sorted map: minute -> sum of d at that minute
for each line (t, d): level[t] += d
cur = 0, best = -1
for each (t, v) in level, in key order:
    cur += v
    v = cur                      # now the value is the level just after t
    if cur > best: best = cur, best_minute = t
print best, best_minute
for each question x:
    find the last key <= x; print its value, or 0 if there is none
```

Why is this correct? After the first loop, `level[t]` is the sum of all `d` at minute `t`. This is true because `+=` on a map creates a missing key with value 0 and then adds. In the second loop the map gives the keys in increasing order. So after we process key `t`, `cur` is the sum of the net changes of every minute up to `t`. That is exactly the level just after minute `t`. We store it back into the same map value. The peak check uses `>`, so an equal later level never replaces an earlier one. That gives the earliest minute. For a question `x`, every log line with `t ≤ x` belongs to some key `≤ x`. The last key `≤ x` has the total of all of them, which is the answer. If no key is `≤ x`, no line has happened yet, and the answer is 0.

Why start `best` at -1? The level is never negative, so the first minute always beats -1. That is a simple way to say "nothing seen yet".

**C++: `map<int, long long>`.** `level[t] += d` groups the lines. A range `for` with `auto &[t, v]` walks the keys in sorted order and lets us change `v` in place. For a question we need the last key `≤ x`. C++ does not have a direct "floor" call, so we build it from `upper_bound`:

```cpp
auto it = level.upper_bound(x);   // first key > x
if (it == level.begin()) answer = 0;
else answer = prev(it)->second;   // the key just before it is the last key <= x
```

Be careful with the bound you pick. `upper_bound(x)` is the first key **greater than** `x`. `lower_bound(x)` is the first key **at least** `x`. If you take `lower_bound(x)` and step back, you lose the case where `x` itself is a key: for `x = 30` in Example 1, `lower_bound` points at 30, stepping back lands on 20, and you print 700 instead of 900. Always check `begin()` before `prev`, because stepping back from `begin()` is undefined behaviour.

**Java: `TreeMap<Integer, Long>`.** `level.merge(t, d, Long::sum)` groups the lines. A loop over `level.entrySet()` visits the entries in key order, and `e.setValue(cur)` changes the value in place; that is allowed while iterating. For a question, `level.floorEntry(x)` returns the entry with the largest key `≤ x`, or `null` if there is none. That is exactly the floor search, in 1 call.

> **Note:** In Java the value type must be `Long`, and the running total must be `long`. With `int cur` and `TreeMap<Integer, Integer>`, the sum wraps past 2147483647 into a negative number with no error. Our tests push the level to about 2.7 · 10^10, so this mistake fails. In C++ the same mistake is `int cur`; there signed overflow is undefined behaviour, and in practice it also wraps.

**Python: a dict plus a sorted list.** Python has no ordered map. The reference adds the lines into a dict, sorts its keys once into `times`, and builds `level` as a list of running totals. `bisect_right(times, x)` is the number of minutes `≤ x`, so `level[i - 1]` is the answer when `i > 0`. Python integers never overflow, so the size of the level is not a worry here.

**JavaScript: a Map plus a sorted array.** The same plan. Sort the keys with `(a, b) => a - b`, because the default `sort()` compares numbers as strings and puts 100 before 20. The level is at most 4 · 10^10, which is far below 2^53, so a plain `number` stays exact and we do not need `BigInt`.

**C: sort an array of lines.** C has no map. The C reference sorts the lines by minute with `qsort`, then walks them and closes a minute only when the next line has a different minute. A binary search answers each question.

What about the fast-looking idea of answering each question by walking the map from the start until the key passes `x`? It is correct, but it is the brute force again in a new coat. With 4 · 10^4 different minutes and 4 · 10^4 questions after the last minute, it makes 1.6 · 10^9 steps through the tree. Our timing of that program was far past the limit. The point of storing the running totals is that each question becomes 1 search.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the running total a 64-bit integer (`long long`, `long`)?
- Are the lines of 1 minute added together before the level is checked?
- Are the minutes walked in increasing order, not in input order?
- Does the peak use a strict `>`, so a tie keeps the earliest minute?
- Does a question before the first minute print 0, with no crash and no `null`?
- Does a question equal to a log minute include that minute's changes?

[[code-tabs]]

The C++ and Java code have the same 3 parts. First a loop reads the `n` lines into the sorted map, adding the changes of each minute together. Then 1 loop over the map in key order turns each change into a level and tracks the peak. Last, each question does 1 search: `upper_bound` and a step back in C++, `floorEntry` in Java. In C++ all output goes into 1 `string` printed once. In Java a `StreamTokenizer` reads the numbers fast, including the negative ones, and a `StringBuilder` collects the output. The Python version does the same with a dict, `sorted` and `bisect_right`.

## Testing / Reflection

Let's run the code on sample 1 and watch the minutes, the levels and the output.

[[visual:tank-dry-run]]

The map after reading the log is {10: 300, 20: 400, 30: 200, 40: -600}. Minute 10 makes the level 300, a new peak. Minute 20 makes it 700, a new peak. Minute 30 makes it 900, a new peak. Minute 40 brings it down to 300, which is not a peak. So the first line is `900 30`. The question 25 finds minute 20 as the last minute at or before it, and prints 700. The question 5 finds nothing, and prints 0. The question 40 finds minute 40 itself, and prints 300. The question 30 finds minute 30, and prints 900.

**Time complexity:** O((n + q) log n). Each of the `n` lines is 1 map insert or update, O(log n). The walk in key order is O(n). Each of the `q` questions is 1 search, O(log n). The C and Python versions sort once in O(n log n) and then do a binary search per question, which is the same bound.

**Space complexity:** O(n) for the map, at most 1 key per line.

Interesting observations:

- **Sort first, then add.** A running total only means something when the events are in time order.
- **Group by key.** A sorted map with `+=` does sorting and grouping together.
- **Store the prefix, not the changes.** Then a question is a floor search, not a walk.
- **A floor search in C++ is `prev(upper_bound(x))`**, guarded by a `begin()` check. In Java it is `floorEntry` or `floorKey`, guarded by a `null` check.

How we tested it:

- The brute force, which adds up all lines for every minute and every question, checked every small test.
- Shuffled logs with many lines per minute catch the input-order walk.
- Logs with only a few minutes, each with big + and - lines, catch a walk that does not merge a minute.
- Logs where the level passes 2147483647 catch an `int` total.
- Logs with changes of only -3 to 3 make the peak repeat many times and check the earliest-minute rule.
- Logs with 4 · 10^4 different minutes and questions after the last minute catch the walk-per-question solution.

Common mistakes:

- Walking the lines in input order.
- Checking the level between 2 lines of the same minute.
- Keeping the total in `int`.
- Using `>=` for the peak, which prints the latest tie instead of the earliest.
- Using `lower_bound(x)` and stepping back, which skips the key `x` itself.
- Calling `prev` on `begin()`, or using a `null` from `floorEntry`.

Related problems in this chapter: `count-in-range-map` (questions about a range of keys in a sorted map) and `merge-bookings-online` (a sorted map of intervals that changes over time).

Interview follow-ups:

- **What if new log lines keep arriving between the questions?** Then stored running totals go stale after each new line. A Fenwick tree over the minutes, or a segment tree, adds a change and answers a prefix sum in O(log n) each.
- **What if we also need the lowest level and its latest minute?** Track a second value in the same walk, with `<=` so that the latest minute wins.
- **What if a question asks for the highest level between minutes `a` and `b`?** That is a range maximum over the stored levels. A sparse table answers it in O(1) after O(n log n) work.
- **What if the minutes were up to 10^18?** Nothing changes in the map version, because it never makes an array indexed by minute. Only the key type grows to `long long` or `Long`.

**Revision card:** for unsorted events (time, change), add them into a sorted map time → change, walk it once in key order to turn the values into running totals, and keep the peak with a strict `>`. The total after `x` is `prev(upper_bound(x))` in C++ or `floorEntry(x)` in Java, with 0 when there is none. Use a 64-bit total.

**A running total is only true in time order: let the sorted map put the events in order, then add.**
