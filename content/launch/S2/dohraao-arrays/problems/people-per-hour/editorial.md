## Problem

**We get `n` museum visitors. Each one came in during hour `s` and left during hour `e`, and is inside in every hour from `s` to `e`, both included. We must print how many people were inside in each of the 24 hours, the busiest hour (the smallest one on a tie), and how many hours had nobody.**

```text
Input          Output
4              0 0 0 0 0 0 0 0 0 1 2 2 2 1 1 0 0 0 0 0 1 1 0 0
9 12           10
10 10          16
11 14
20 21
```

Hours 10, 11 and 12 each have 2 people, so the busiest hour is the smallest of them, 10. Only 8 hours have anyone inside, so `24 - 8 = 16` hours are empty.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. This one is a story with three questions in it. Turning the story into code means finding the one structure that answers all three.

Let's break the statement into its **key parts**:

- The day has exactly **24 hours**, numbered **0 to 23**. That is a small, fixed range.
- A visitor `s e` is inside in **every hour from `s` to `e`, both included**. This is important: `9 11` means hours 9, 10 **and 11**, and `14 14` means hour 14.
- **Answer 1:** 24 numbers, the people inside in hours 0, 1, ..., 23.
- **Answer 2:** the busiest hour. On a **tie**, the **smallest** hour.
- **Answer 3:** how many of the **24** hours had nobody. All of them count, also the ones before the first visitor and after the last.
- `n` can be `10^5`, and each visitor covers at most 24 hours.

We write the whole program ourselves, so let's write its shape first. Three questions, three small helper functions, all reading the same array:

```cpp
vector<int> hourCounts(const vector<int>& starts, const vector<int>& ends);  // 24 boxes
int busiestHour(const vector<int>& cnt);                                    // max with index
int emptyHours(const vector<int>& cnt);                                     // count zeros

int main() {
    // read n, then n pairs s e
    // cnt = hourCounts(...)
    // print cnt on one line, then busiestHour(cnt), then emptyHours(cnt)
    return 0;
}
```

We do not have the bodies yet, but we already see that the whole problem rests on one array of 24 boxes.

### Questions about the visitors

- Can there be no visitors? **No**. `n` is at least 1.
- Can `s` equal `e`? **Yes**. Then the visitor is inside for one hour.
- Can `s` be bigger than `e`? **No**. Nobody stays past midnight here.
- Are the visitors in any order? **No**. They can come in any order.
- Can many visitors have the same `s` and `e`? **Yes**.

### Questions about the numbers

- How big can one hour's count get? At most `n = 10^5`. That fits easily in an `int`.
- How many boxes do we need? **Exactly 24**, numbered 0 to 23. Hour 23 is a real hour, so box 23 must exist.

### Questions about the output

- Line 1: 24 numbers with single spaces, even when many are 0.
- Line 2: one hour from 0 to 23. Since there is at least one visitor, the busiest count is at least 1.
- Line 3: a number from 0 to 23. It can be 0 when every hour had someone. It can never be 24, again because there is a visitor.

> **Note:** "Both included" and "smallest on a tie" are two tiny phrases that change the answer. When a statement spells out a rule like this, it is usually because the obvious code gets it wrong. Underline those phrases before you write anything.

We have a good basic picture now. Let's move to the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 visitor:  9 11       ->  hours 9, 10, 11 have 1; busiest 9; empty 21
```

**Why this example?** It is the simplest case, and it checks "both included": three hours, not two. Then the busiest hour is the first of three tied hours, 9.

```text
2 visitors: 5 5, 5 5   ->  hour 5 has 2; busiest 5; empty 23
```

**Why this example?** Both visitors have `s = e`. A loop that stops before `e` counts nobody at all, and then every hour looks empty.

```text
2 visitors: 6 8, 10 12 ->  hours 6-8 and 10-12 have 1; busiest 6; empty 18
```

**Why this example?** There is one empty hour **between** the visitors (hour 9) and many **outside** them (0 to 5 and 13 to 23). Counting empty hours only between the first and the last busy hour gives 1 instead of 18. It also has a six-way tie for the busiest hour.

```text
4 visitors: 9 12, 10 10, 11 14, 20 21   ->  busiest 10; empty 16
```

**Why this example?** It mixes everything: overlapping stays, a one-hour stay, a tie between hours 10, 11 and 12, and empty hours at both ends of the day and in the middle. It is still small enough to follow by hand. This is the example we will run.

Some observations:

- The hours are a **small fixed range**, 0 to 23. A small range that we must count over points to a **count array**: one box per hour, `cnt[h]`.
- A visitor does not add to **one** box, like a vote would. It adds to a **run** of boxes, `s` to `e`. That is just a short loop per visitor, at most 24 steps.
- Once the 24 boxes are filled, the other two answers need only the boxes, not the visitors. Answer 2 is the **max with its index** pattern, and answer 3 is the **counting** pattern.
- With `n = 10^5` visitors and at most 24 hours each, filling the boxes is at most `2.4·10^6` steps. That is small.

### Brute force

Let's start from hour 0 with the most direct reading of answer 1: "how many visitors are inside during hour `h`?" For each hour, walk all the visitors and count those with `s <= h <= e`:

- Hour 0: is `9 <= 0 <= 12`? No. `10 <= 0`? No. And so on: count 0.
- ...
- Hour 9: `9 <= 9 <= 12` yes, `10 <= 9` no, `11 <= 9` no, `20 <= 9` no: count 1.
- Hour 10: `9 <= 10 <= 12` yes, `10 <= 10 <= 10` yes, the others no: count 2.

```python
cnt = []
for h in range(24):
    inside = 0
    for s, e in visits:
        if s <= h <= e:
            inside += 1
    cnt.append(inside)
```

This is correct and, with only 24 hours, it is not even slow: `24 · n` checks. But it has two costs. It must **store** all `n` visitors first, because it reads them 24 times. And it turns the problem around: it asks every hour about every visitor, although most visitors have nothing to do with most hours.

### Optimal

Turn it the other way. Read a visitor, and immediately add 1 to every hour that visitor covers:

```python
for h in range(s, e + 1):
    cnt[h] += 1
```

Note the `e + 1`: Python's `range` stops **before** its end, so to include hour `e` we must go to `e + 1`. In C++ and Java the same thing is written `h <= e`.

Now each visitor is handled once, as soon as it is read, and never needed again. The work is the total length of all the stays, at most `24 · n`, and the memory is just 24 boxes.

Then the other two answers:

- **Busiest hour.** Start with `best = 0`. For `h = 1 .. 23`, if `cnt[h] > cnt[best]`, set `best = h`. Because the test is **strictly** greater, a later hour with the **same** count does not replace `best`, so a tie keeps the smallest hour. That is exactly the rule we need.
- **Empty hours.** Walk all 24 boxes and count the ones equal to 0.

Let's run it by hand on our chosen example, starting from visitor 0, with all 24 boxes at 0:

- Visitor 0 is `9 12`: boxes 9, 10, 11 and 12 become 1.
- Visitor 1 is `10 10`: box 10 becomes 2. Only one box, because `s = e`.
- Visitor 2 is `11 14`: boxes 11 and 12 become 2, boxes 13 and 14 become 1.
- Visitor 3 is `20 21`: boxes 20 and 21 become 1.
- The boxes now read `0 0 0 0 0 0 0 0 0 1 2 2 2 1 1 0 0 0 0 0 1 1 0 0`.
- Busiest: `best = 0` (count 0). Hour 9 has 1 > 0, so `best = 9`. Hour 10 has 2 > 1, so `best = 10`. Hours 11 and 12 have 2, which is **not** greater than 2, so `best` stays 10. Nothing later beats 2. The answer is 10.
- Empty: the boxes with 1 or 2 are hours 9 to 14, 20 and 21, which is 8 boxes. The other 16 are 0. The answer is 16.

All three match the expected output.

Let's also check the second sample quickly, because it sits at the other extreme: visitors `0 23`, `0 5` and `18 23`.

- Visitor `0 23` puts 1 in every box. Visitors `0 5` and `18 23` add 1 more to boxes 0 to 5 and 18 to 23.
- The boxes read `2 2 2 2 2 2 1 1 1 1 1 1 1 1 1 1 1 1 2 2 2 2 2 2`.
- Busiest: hour 0 already has 2, and nothing later is **strictly** bigger, so the answer is 0, even though hour 23 also has 2.
- Empty: no box is 0, so the answer is 0.

This sample has no empty hour and a tie between the first and the last hour of the day. With `>=`, the answer would be 23.

Recap of what we found:

1. One **count array of 24 boxes** answers all three questions.
2. A visitor fills a **run** of boxes, `s` to `e`, **with `e` included**.
3. A **strict `>`** in the max loop gives the smallest hour on a tie.
4. The empty count walks **all 24** boxes.

Now let's look at three wrong turns. Each one passes some tests, which is what makes it dangerous.

**Wrong turn 1: the half-open loop.** In Python, `for h in range(s, e):` looks natural, because that is how we usually loop over an array. But it stops at `e - 1`. On our example, visitor `10 10` adds nothing at all, and visitor `9 12` misses hour 12. The counts become `... 1 1 2 1 1 0 ...` and the busiest hour turns into 11. **Lesson: when a range is "both included", the loop needs `e + 1` in Python or `<= e` in C++ and Java. Check the end of every loop against the words of the statement.**

**Wrong turn 2: `>=` in the max loop.** With `if (cnt[h] >= cnt[best])`, hours 11 and 12 each replace `best`, and the answer becomes 12. On most random tests the maximum is unique, so this bug hides. **Lesson: the comparison sign decides the tie rule. Strict `>` keeps the first, `>=` keeps the last. Decide on purpose.**

**Wrong turn 3: empty hours only "inside the day".** It is tempting to find the first busy hour (9) and the last busy hour (21), and count the zeros between them. That gives 5 (hours 15 to 19), not 16. The museum was empty from midnight to 9 a.m. too. **Lesson: when the statement says "of the 24 hours", walk all 24. Do not shrink the range because it "looks" like the interesting part.**

> **Note:** A useful habit when a problem has several answers: test each answer with its own example. Our examples were chosen so that each wrong turn fails a different one: `5 5` breaks the counts, the tie breaks the busiest hour, and `6 8, 10 12` breaks the empty count.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the count array have 24 boxes, numbered 0 to 23? Yes.
- Does the inner loop include `e` (`h <= e`, or `range(s, e + 1)`)? Yes.
- Does a visitor with `s = e` add exactly 1 to exactly one box? Yes.
- Does `best` start at 0, and does the loop use strict `>`? Yes.
- Does the empty count walk all 24 boxes? Yes.
- Is line 1 exactly 24 numbers with single spaces, followed by the two other lines? Yes.
- Is every count an `int`? Yes, at most `10^5`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each visitor fills a run of boxes, the busiest-hour walk moves only on a strictly bigger count, and the zeros are counted at the end.

[[visual:people-per-hour-dry-run]]

### What is the time complexity?

Each visitor adds to at most 24 boxes, and the two walks over the boxes take 24 steps each, so the time complexity is `O(24 · n)`, at most about `2.4·10^6` steps. Since 24 is a constant, this is `O(n)`.

> **Note:** Spaced practice helps this pattern stick. In a few days, try to rewrite `hourCounts` from memory and check it against these examples. If the `e + 1` or the strict `>` slips, that is the part to review.

### What is the space complexity?

`O(24)` for the boxes if we add each visitor while reading. Our reference stores the visitors first to keep the helper functions simple, which is `O(n)`.

### Interesting observations

- A count array is not only for "one value, one box". Here one visitor fills a whole run of boxes. The array is the same; only the update is a loop.
- One array, three questions: build the structure once, and every answer becomes a short walk over it.
- The tie rule lives in one character, `>` versus `>=`. That is why ties deserve a test of their own.
- When the range of boxes is small and fixed, it is safe to loop over **all** of it. There is no need to track the first and last used box.

### Related problems

From our own bank: `warehouse-restock` (a count array with ids as boxes, filled one record at a time), `odd-one-out-id` (a count array with a parity test), `merge-attendance` (another story where the order and the "each once" rule matter), and `top-scorer-per-house` (max with index again, inside groups).

### Common mistakes

- Stopping the inner loop at `e - 1`, so the leaving hour and every one-hour stay are lost.
- Using `>=` and printing the largest tied hour.
- Counting empty hours only between the first and the last busy hour.
- Making the array 23 boxes, so hour 23 has no box.
- Starting `best` at an hour other than 0, or comparing `cnt[h]` with a stored maximum but forgetting to update that maximum.

### Edge cases our tests check

A single visitor in hour 0, in hour 23, or inside all day; visitors with `s = e`; three tied blocks of hours; a tie between two separate single hours; a tie across almost the whole day; busy hours at both ends of the day with an empty middle; empty hours only outside the visitors; and `10^5` visitors in full-size tests, including ones where every hour is tied by design.

### Interview follow-ups

- "The day has `10^9` seconds instead of 24 hours." A loop per visitor is too slow. Add `+1` at `s` and `-1` at `e + 1` in a difference array, then take running sums: `O(n + range)`.
- "Print all the busiest hours, not just the smallest." Find the maximum first, then walk again and print every hour with that count.
- "Find the longest run of busy hours." Walk the boxes once and track the current run of non-zero boxes, the same as a longest-streak problem.

**Reflection links a new idea to an old one: this is the count array from the frequency chapter, filled over a range instead of one box at a time, followed by the max-with-index and counting patterns from traversal.**
