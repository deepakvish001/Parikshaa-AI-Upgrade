## Problem

**Given 2 lists of scores, each sorted from lowest to highest and either of them possibly empty, print all scores in order on line 1 and every different score once on line 2.**

```
Input:
4
35 40 40 72
5
-4 35 50 72 90

Output:
-4 35 35 40 40 50 72 72 90
-4 35 40 50 72 90
```

Line 1 keeps all 9 scores. Line 2 keeps 35, 40 and 72 only once, even though 35 and 72 come from both rooms.

## Understand The Problem

Merging 2 sorted lists is one of the most common interview questions, so the interviewer is not testing whether you have heard of it. They are testing the 4 parts of the rubric: do you read carefully (problem solving), do you write it cleanly (coding), do you say what you are doing (communication), and do you check the corners (testing). On a problem this well known, the corners are where the marks are.

**Questions to ask first.**

1. **Input format: how is a list given, and how is an empty list given?** A list is a count on 1 line and the scores on the next line. An empty list is a count of 0 and an **empty line**. This question uncovers the first trap: code that reads the line and splits it may get 1 empty token instead of 0 tokens, and code that touches `a[0]` crashes.
2. **Ranges: how many scores, how big?** Each list has up to 20000 scores, and each score is from -10^9 to 10^9. We only compare scores, never add them, so 32-bit or 64-bit both work. Up to 40000 numbers on a line means output must be built in 1 string, not printed number by number with a flush.
3. **Which way are the lists sorted, and can scores repeat?** Non-decreasing: from lowest to highest, with repeats allowed. "Sorted" without a direction is a classic gap, so ask. Repeats matter for line 2.
4. **Edge cases: can both lists be empty?** No: `n + m ≥ 1`. So line 1 and line 2 always have at least 1 number. Can 1 list be empty? Yes. Can 1 list end long before the other? Yes, for example when every score of room A is lower than every score of room B.
5. **Output format: what does "different" mean on line 2?** Different across **both** lists together. A score that appears once in room A and once in room B is printed once. This question uncovers the third trap.
6. **Expected complexity?** Sorting everything again costs O((n + m) log(n + m)) and would pass here. But the lists are already sorted, and the interviewer expects you to use that: O(n + m).

> **Note:** "How is an empty list given?" sounds too small to ask. It is the question that decides whether your program crashes on 1 test of every 5 in an online assessment, where a crash scores 0 for that test.

Say the plan for the start of the interview in 3 sentences: "Both lists are sorted from low to high, and one of them may be empty. I will walk both with 1 pointer each and always take the smaller front score. For line 2, I keep a score only when it is different from the last score I kept."

The shape of the solution, before we know it:

```
read list A, read list B -> merge with 2 pointers -> line 1 all, line 2 each value once
```

## Coming Up With The Solution

We work 3 small examples by hand, then go from the simplest correct idea to the one the interviewer wants.

**Example 1:** room A `35 40 40 72`, room B `-4 35 50 72 90`.

**Why this example?** It has repeats inside room A (40 twice) and repeats across the rooms (35 and 72 in both). Let's merge by hand. Put a finger on the first score of each list, and always take the smaller one:

```
fronts 35 | -4  -> take -4 (B)
fronts 35 | 35  -> take 35 (A)   tie: either is fine
fronts 40 | 35  -> take 35 (B)
fronts 40 | 50  -> take 40 (A)
fronts 40 | 50  -> take 40 (A)
fronts 72 | 50  -> take 50 (B)
fronts 72 | 72  -> take 72 (A)
fronts -- | 72  -> take 72 (B)   A is used up
fronts -- | 90  -> take 90 (B)
```

Line 1 is the 9 taken scores. For line 2, look at the taken scores in order: equal scores came out **next to each other**, from whichever room. So a score is new exactly when it differs from the previous kept one: -4, 35, 40, 50, 72, 90.

**Example 2:** room A empty, room B `10 10 20`.

**Why this example?** It is the empty list. The input has the line `0` and then an empty line. The merge should just copy room B: `10 10 20`, and line 2 is `10 20`. A program that starts with "compare `a[0]` and `b[0]`" has nothing to compare and crashes.

**Example 3:** room A `5 5 5`, room B `1 2 5 9`.

**Why this example?** Room A runs out while room B still has the score 9. Trace it: take 1, 2, then the 5s. After the last 5 of room A, room A is used up, but 9 is still waiting. Code that stops "when 1 list ends" loses it. Also, 5 is in both rooms, 4 times in all, and must appear on line 2 once.

Edge cases from the questions, written down before any code:

- 1 list empty, the other list has 1 score.
- All scores of A below all scores of B: the whole of B is the tail.
- All scores of B below all scores of A: the whole of A is the tail.
- Every score equal, in both lists: line 2 is 1 number.
- A score present in both lists.

### Brute force

Think aloud: "The simplest correct thing is to forget that the lists are sorted."

```
both = A + B
sort both                       -> line 1
take the set of both, sort it   -> line 2
```

It is clearly correct: sorting puts every score in order, and a set keeps each value once. It also handles an empty list without effort, because joining an empty list changes nothing. Its cost is O((n + m) log(n + m)). With 40000 scores that is fast, so it would pass here.

So why not stop? Because in an interview the brute force is a step, not the answer. Say its cost, then say what it ignores: "This does not use the fact that both lists are already sorted. Sorted input usually means I can do it in 1 pass." That sentence earns the problem solving mark, even before the better code exists. It is also our checker for the stress test.

### Optimal

Use the sortedness. The smallest score of all is at the front of room A or at the front of room B, nowhere else. Take it, and the same is true for what is left. That gives the 2 pointer merge:

```
i = 0, j = 0
while i < n or j < m:
    if j == m or (i < n and a[i] <= b[j]):
        x = a[i]; i = i + 1
    else:
        x = b[j]; j = j + 1
    append x to line 1
    if line 2 is empty or its last value != x: append x to line 2
```

3 details carry the whole solution:

1. **The loop condition is `or`, not `and`.** We keep going while **either** list has scores left. Then there is no separate "copy the tail" step to forget.
2. **The choice handles a used-up list.** If `j == m`, room B is used up and we take from room A. If `i == n`, the condition `i < n and ...` is false and we take from room B. An empty list is just a list that is used up from the start, so it needs no special code at all.
3. **Line 2 compares with the last kept value.** Equal scores leave the merge side by side, whichever room they come from. So "different from the last kept value" means "new", across both lists.

Why is it correct? At every step, both lists' remaining parts are sorted, so the smallest remaining score is one of the 2 fronts (or the only front, when 1 list is used up). We take it. So line 1 comes out in non-decreasing order and contains every score exactly once, because each step moves exactly 1 pointer by 1. For line 2, since line 1 is sorted, all copies of a value form 1 block, and we keep only the first of each block.

What about a tie, when `a[i] == b[j]`? For plain numbers it does not matter which one we take: both are the same score, and line 1 looks the same either way. We use `<=`, so room A goes first. Say this choice out loud anyway. If the interviewer changes the problem to records, for example "each score comes with a roll number, and on a tie room A goes first", then `<=` is exactly what keeps that order, and `<` would break it. Showing that you noticed the tie, even where it is harmless, is a good communication point.

On Example 3 the loop takes 1 (B), 2 (B), 5 (A), 5 (A), 5 (A), 5 (B), then `i == 3 == n`, so it takes 9 (B). Line 2 keeps 1, 2, 5 and 9.

**Wrong turn 1: loop while both lists have scores.** Many people learned the merge as "while `i < n` and `j < m`, take the smaller; then copy what is left". Under interview pressure the "then copy" part is often left out. **But this gives the wrong answer!** On Example 3 it prints `1 2 5 5 5 5` and `1 2 5`: the 9 is gone. On Example 2 it prints 2 empty lines, because the loop never runs. Changing `and` to `or` with the right choice makes the tail impossible to forget.

**Wrong turn 2: assume both lists have a first score.** A candidate who skipped question 1 often starts line 2 with `min(a[0], b[0])` so that "there is always a previous value". On Example 2, `a[0]` does not exist. In Java that is an `ArrayIndexOutOfBoundsException`: a runtime error. In C++ reading `a[0]` of an empty `vector` is undefined behaviour: it may print garbage, it may crash, and it may even pass the samples on your machine. That is worse than a clean crash.

**Wrong turn 3: remove repeats inside each list, then merge.** It sounds efficient: "dedupe A, dedupe B, merge the short lists". On Example 1 it prints `-4 35 35 40 50 72 72 90` on line 2: 35 and 72 twice, because each of them is in both rooms. That is question 5: "different" means different across both lists.

**Wrong turn 4: use a sentinel that can be a real score.** Some write `last = 0` or `last = -1` as "no value yet". If 0 is a real score and the first merged score is 0, it is never printed on line 2. With negative marking, every small number is a real score. Use a flag, an empty check, or a value outside the range.

> **Note:** The 3 wrong turns that fail most often in interviews are all on this page: the tail, the empty list and "different across what?". None of them is about the idea of merging. All of them are about reading the statement.

**C++.** `cin >> n` skips spaces and newlines, so an empty line is skipped without any code. Store scores in `vector<long long>` (or `int`; they fit). Build each output line in a `string` and print once; `endl` after each number would flush 40000 times.

**Java.** Read with `BufferedReader` and a `StringTokenizer` that asks for the next line when it runs out of tokens. That skips the empty line by itself. Be careful with the common shortcut `br.readLine().split(" ")`: on an empty line it returns an array with 1 empty string, and `Long.parseLong("")` throws a `NumberFormatException`. Build both lines in `StringBuilder`s.

**Python and JavaScript.** Reading all input and splitting on whitespace makes an empty line disappear, which is what we want. Join the scores with `" ".join(...)` (Python) or `.join(" ")` (JavaScript) and write once.

## Writing The Solution

Say the 3 details before typing: "`or` in the loop, take from A when B is used up, compare with the last kept value." Then check these before running:

- Is the loop `while i < n or j < m`?
- Does the choice look at `j == m` before it reads `b[j]`?
- Does the program never read `a[0]` or `b[0]` directly?
- Is line 2 compared with the last kept score, not with the previous score of the same list?
- Is each line built once and printed once?

[[code-tabs]]

The C++ code reads both lists into vectors, runs the merge, and joins the 2 result vectors into 1 string. The Java code builds both lines in `StringBuilder`s and uses a flag `any` for "nothing kept yet". The Python code fills the 2 lists `merged` and `distinct` and joins them. The line `kept = len(distinct)` is only there so that the dry run can show the count after each step.

## Testing / Reflection

First, let's watch the code on sample 1.

[[visual:merge-dry-run]]

The merge takes -4 from room B, then 35 from room A and 35 from room B; the second 35 does not grow the distinct count. Then 40 and 40 from room A (1 new value), 50 from room B, 72 from each room (1 new value), and finally 90 from room B after room A is used up. Line 1 has 9 scores, line 2 has 6.

**How to test it.** Turn every clarify answer into a test you can run in 1 minute:

- Room A empty: `0`, empty line, `3`, `10 10 20` gives `10 10 20` and `10 20`.
- Room B empty: `5`, `0 0 0 0 0`, `0`, empty line gives 5 zeros and `0`. This also checks that 0 is not lost to a sentinel.
- 1 list ends first: `5 5 5` and `1 2 5 9` must keep the 9.
- All of A below all of B, and the other way round: the whole tail must be copied.
- The same score in both lists: `3 6` and `1 3 6 6` gives line 2 `1 3 6`.
- Every score equal: `4 4 4` and `4 4` gives line 2 `4`.

Think about how each wrong turn would score in an OA with partial marks. The `and` loop fails almost every test, because almost every test has a tail: it scores close to 0. The `a[0]` version fails only the tests with an empty list, maybe 1 test in 4: a score of 75, and no clue why. The per-list dedupe fails every test where the rooms share a score. The bugs that lose a few tests are the dangerous ones, because nothing looks broken.

Then the stress test: many tiny random tests, the brute force against the 2 pointer code.

```
for i in $(seq 1 500); do
  echo "$i $((i % 6)) $(((i / 6) % 6)) small" | python3 gen.py > t.in
  [ "$(head -1 t.in)" = "0" ] && [ "$(sed -n 3p t.in)" = "0" ] && continue
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The sizes run from 0 to 5, so empty lists come up often, and the scores from -5 to 5 repeat a lot. The second line skips the 1 case where both lists are empty, which the input never has. Our solution agreed with the brute force on every test. The version with the `and` loop failed on the very first test.

> **Note:** Let the stress test pick list sizes of 0 on purpose. Random sizes from 1 to 100 would never produce an empty list, and the bug that crashes on it would survive 1000 tests.

**Time complexity:** O(n + m). Each step of the loop moves 1 pointer by 1.

**Space complexity:** O(n + m) for the 2 lists and the 2 output lines.

Interview follow-ups:

- **What if there are `k` sorted lists?** Keep the `k` fronts in a min-heap: O(N log k) for `N` scores in all.
- **What if line 2 must show how many times each score appears?** Count the length of each block while merging: the same loop, with a counter that resets when the value changes.
- **What if we want only the scores that are in both rooms?** The same 2 pointers: when the fronts are equal, keep the score and move both; otherwise move the smaller one.
- **What if the notice board wants the scores from highest to lowest?** Start both pointers at the last score and walk backwards, taking the larger back score each time. Do not merge and then reverse unless you say why: it is 1 extra pass, which is fine, but the interviewer wants to see that you know both.
- **What if the lists are too big for memory and arrive as 2 streams?** The merge only ever looks at 2 fronts, so it works on streams with O(1) memory.

**Revision card:** 2 pointers while `i < n` or `j < m`; take `a[i]` when `j == m` or `a[i] <= b[j]`; line 2 keeps `x` when it differs from the last kept value. O(n + m), no `a[0]`, no lost tail.

**On a famous problem the idea is free; the marks are in the empty list, the tail and the word "different", so ask about them before you code.**
