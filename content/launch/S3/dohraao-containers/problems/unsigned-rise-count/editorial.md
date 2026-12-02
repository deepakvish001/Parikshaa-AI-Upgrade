## Problem

**There are `q` sheets, and sheet `j` has `k` readings `a[0], …, a[k-1]`, where `k` can be 0. For each sheet, print how many positions `i` have `a[i] < a[i+1]`: how many readings are bigger than the reading just before them on the same sheet.**

```
Input:
4
5 3 7 7 2 9
0
1 42
3 1 2 3

Output:
2
0
0
2
```

On the first sheet, 3 → 7 is a rise, 7 → 7 is not (equal is not bigger), 7 → 2 is a fall, and 2 → 9 is a rise: 2 rises. The second sheet is empty and the third has 1 reading, so neither has any pair of neighbours. The last sheet rises 2 times.

## Understand The Problem

This is a revision problem, and the task is short on purpose. The work is not in the idea. It is in 2 small details that crash or quietly break real programs: sheets with 0 readings, and the word "bigger".

> **Note:** A loop over pairs of neighbours runs `k - 1` times. When `k` is 0, `k - 1` is -1 in normal maths. In C++, `v.size()` is an **unsigned** number of type `size_t`, and `v.size() - 1` for an empty vector is not -1. It wraps around to the largest `size_t`, about 1.8 · 10^19.

Break the statement into parts:

- **A sheet** is 1 line: first `k`, then `k` readings. A line with only `0` is an empty sheet.
- **A rise** is a position `i` where the next reading is strictly bigger: `a[i] < a[i+1]`. Equal readings are not a rise.
- **Pairs never cross sheets.** The last reading of 1 sheet is not compared with the first reading of the next.
- **The answer** for a sheet with 0 or 1 readings is 0, because it has no pair at all.

The shape of the solution:

```
for each sheet:
    read k and the k readings
    rises = number of i from 0 to k-2 with a[i] < a[i+1]
    print rises
```

### Questions about the input

- How many sheets? **1 to 10^5.**
- How many readings in all? **At most 10^5, added over all sheets.** One sheet may hold all of them, or every sheet may be empty.
- How big are the readings? **0 to 10^9.** They fit in a 32-bit `int`. We only compare them, so there is no sum that could overflow.

### Questions about the output

- Exactly `q` lines, 1 per sheet, in order. Each is a number from 0 to `k - 1`, or 0 for an empty sheet.

## Coming Up With The Solution

Let's work some sheets by hand.

**Example 1:** the sample above → `2`, `0`, `0`, `2`.

**Why this example?** It has a pair of equal readings (7 and 7), an empty sheet and a sheet with 1 reading. Each of these breaks a different wrong program, as we will see.

**Example 2:** sheets `5 5` and `4 1` → `0`, `0`.

**Why this example?** Neither sheet rises: the first stays the same and the second falls. A program that counts `<=` prints 1 for the first sheet.

**Example 3:** 1 sheet `10 20 30 40 50 60` → `5`.

**Why this example?** It rises at every step, so the answer is the largest possible for 6 readings, `k - 1 = 5`. It checks that the loop does not stop 1 pair early.

**Example 4:** sheets `0` and `2 8 9` → `0`, `1`.

**Why this example?** The empty sheet comes first. A program with the `size() - 1` loop dies on line 1, before it prints anything, so even the easy second sheet gets no answer. It also shows that an empty sheet must not change how the next sheet is read: `k = 0` means the very next number is the `k` of the next sheet.

What did our hands do? For each sheet we went from left to right, and at each reading we looked back at the reading just before it. We never needed 2 readings that were far apart, and we never looked at another sheet.

Observations:

- Each reading is compared only with its left neighbour on the same sheet.
- So we do not even have to store a sheet. We can keep just the previous reading while we read.
- A sheet with `k` readings has `k - 1` pairs when `k ≥ 1`, and 0 pairs when `k = 0`. The formula `k - 1` is wrong for `k = 0`, so the code must not trust it blindly.

### Which tool and why

This time the choice is about how much to store. Let's compare 3 ways, by memory and by how risky the loop is.

| Way | memory | loop | risk |
|---|---|---|---|
| a new `vector` / array for each sheet | O(k) | over `i` with `i + 1 < size` | the `size() - 1` trap |
| 1 long array of all readings, with start positions | O(total) | from the start of a sheet to its end | crossing into the next sheet |
| no container, only the previous reading | O(1) | 1 compare per reading | none, if the first reading is handled |

All 3 are O(total) in time. The first way is the most common in real code, so the main references use it and teach the safe loop. The C reference uses the third way: it keeps only `prev` and compares each new reading with it. The second way works too, but its borders are easy to get wrong.

### Brute force

The plainest correct program builds every pair of neighbours with `zip` in Python:

```
for each sheet a:
    rises = number of (x, y) in zip(a, a[1:]) with x < y
```

`zip(a, a[1:])` stops at the shorter list, so it makes no pair at all for an empty sheet or a sheet of 1. There is no index arithmetic, so there is nothing to get wrong. This is already O(k) per sheet, so here the "brute force" is not slow. It is our checker because it is the hardest to get wrong, not because it is simple to write.

### Optimal

The optimal program is the same O(total) loop, written carefully in each language. The danger is all in C++. Here is the tempting version:

```cpp
for (size_t i = 0; i < a.size() - 1; i++)
    if (a[i] < a[i + 1]) rises++;
```

It looks perfect, and on the first sheet of Example 1 it prints 2, which is right. Then comes the empty sheet. `a.size()` is 0, and `a.size() - 1` is computed in `size_t`, which has no negative numbers. So 0 - 1 wraps to 18446744073709551615. The condition `0 < 18446744073709551615` is true, and the loop reads `a[0]` from a vector with no elements. **But this crashes!** On our machine the program dies with a segmentation fault at that moment and prints nothing at all. On another day, with another vector, it might read garbage memory and print a huge count instead. Either way, the answer for the empty sheet should simply be 0.

Why "crash or garbage"? A fresh `vector<int> a(0)` owns no memory at all, so its data pointer is usually null, and reading `a[0]` touches address 0. The operating system stops the program at once. But if a program reuses 1 vector and calls `a.clear()` between sheets, the old memory is still there. Then `a[0]`, `a[1]` and so on read old readings and whatever lies after them, the loop runs on and on, and the program either crashes later or counts rises that do not exist. Undefined behaviour means exactly this: the result depends on luck, not on your code. A test that happens to have no empty sheet passes, which is why this bug survives in real code for a long time.

The same happens if `i` is an `int`. In `i < a.size() - 1`, C++ converts `i` to `size_t` before it compares, so the wrap-around is still there. Your compiler warns about this with `-Wall` ("comparison of integer expressions of different signedness"), which is one good reason to compile with warnings on.

> **Note:** In C++, never subtract from `size()` in a loop condition. Write `i + 1 < a.size()` instead of `i < a.size() - 1`. Adding to the left side is always safe, because `i + 1` never wraps for real sizes. Another safe way is to cast first: `(long long)a.size() - 1`.

Now let's prove the safe loop correct. The loop `for (i = 0; i + 1 < k; i++)` visits exactly the `i` with `0 ≤ i ≤ k - 2`. For `k ≥ 2` those are all `k - 1` pairs `(i, i + 1)` of the sheet, and the `if` counts the rises among them. For `k = 0` or `k = 1`, the condition `i + 1 < k` is false at once, so the count stays 0, which is the right answer for a sheet with no pairs.

What about Java? An array's `length` and a list's `size()` are plain signed `int`s. For an empty array, `a.length - 1` is -1, and `i < -1` is false at once. So the Java loop `for (int i = 0; i < a.length - 1; i++)` is **safe**, and the Java reference uses it on purpose. Java simply has no unsigned size. The same is true in Python, where `range(k - 1)` is empty for `k = 0`, and in JavaScript.

> **Note:** "Safe in Java" does not mean "safe everywhere". If you translate a Java loop to C++ line by line, `a.length - 1` becomes `a.size() - 1`, and the bug appears. When you move code between languages, check every subtraction from a size.

The second tempting mistake is in the comparison. A student reads "the price went up" and writes `a[i] <= a[i + 1]`, maybe thinking "not down" means "up". On Example 1 the pair 7, 7 is then counted, and the first sheet gives 3 instead of 2. On Example 2 the sheet `5 5` gives 1 instead of 0. "Bigger" means strictly bigger: `<`.

The third mistake comes from a smart idea done badly. A student reads every reading into 1 long array, remembers where each sheet starts, and then counts each sheet from its start. If the loop for a sheet runs 1 step too far, it compares the last reading of that sheet with the first reading of the next one. On Example 1, the first sheet ends with 9 and the third sheet starts with 42, while the empty second sheet adds no readings in between. So 9 < 42 is counted, and the first sheet gets 3. The border of a sheet is part of the data, so a flat array must stop exactly at it.

> **Note:** A flat array with start positions is a good trick when you need all readings at once, but then every loop must use the start of the next sheet as its end, with `<` and not `<=`. For this problem we do not need all readings at once, so a fresh vector per sheet, or no container at all, is simpler.

Now the 2 main languages in detail.

**C++:** read `k`, make `vector<int> a(k)` and read the readings into it. A `vector` of size 0 is fine and owns no memory. Then loop with `size_t i = 0; i + 1 < a.size(); i++`. Collect the answers in 1 `string` and print it once. With up to 10^5 sheets, reading with `cin` after `ios::sync_with_stdio(false)` is fast enough.

**Java:** read with a small hand-written reader over `DataInputStream`, because `Scanner` is slow for 10^5 numbers. Make `int[] a = new int[k]`; an array of length 0 is legal. The loop `for (int i = 0; i < a.length - 1; i++)` is safe because `a.length - 1` is a signed -1 when `a` is empty. Collect the answers in a `StringBuilder`.

**Python** reads all tokens at once and uses `range(k - 1)`, which is empty for `k = 0` and `k = 1`. **JavaScript** uses `i + 1 < k` on plain numbers. **C** keeps only the previous reading and counts a rise when `i > 0` and `prev < v`.

## Writing The Solution

Sanity checks first:

- Does a sheet with 0 readings print 0, with no crash and no read outside the sheet?
- Does a sheet with 1 reading print 0?
- Is the comparison strict, `<`, so that equal neighbours are not counted?
- Does the count start again at 0 for every sheet, and does no pair cross 2 sheets?
- Is all output collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java programs have the same shape: for each sheet, read `k` and the readings into a fresh container, count the rises with a safe loop, and add the count to the output. The only real difference is the loop condition. C++ uses `i + 1 < a.size()`, because `size()` is unsigned. Java can use `i < a.length - 1`, because `length` is signed. The Python version adds each count to the list `out`, which is joined and printed at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch each rise and each answer.

[[visual:unsigned-rise-count-dry-run]]

On the first sheet, 3 < 7 is the first rise. 7 < 7 is false, and 7 < 2 is false. 2 < 9 is the second rise, so the answer is 2. The second sheet has `k = 0`: `range(-1)` is empty, no pair is looked at, and the answer is 0. The third sheet has 1 reading, so again no pair, and the answer is 0. On the last sheet, 1 < 2 and 2 < 3 are both rises, so the answer is 2.

**Time complexity:** O(q + total): each sheet costs O(1) to start plus O(1) per reading.

**Space complexity:** O(k) for the largest sheet with a vector per sheet, or O(1) beyond the output with the "previous reading" way.

Interesting observations:

- **The size of a container is unsigned in C++.** `size() - 1`, `size() - k` and `a.size() - b.size()` all wrap around instead of going below 0.
- **Add on the left instead of subtracting on the right.** `i + 1 < n` and `i < n - 1` mean the same thing in maths, but only the first one is safe when `n` is an unsigned 0.
- **Sometimes the best container is none.** Each reading needs only its left neighbour, so 1 variable is enough.
- **Edge sizes deserve their own tests.** Sizes 0 and 1 are where formulas like `k - 1` stop matching reality, so test them on purpose, every time.

How we tested it:

- The brute force, which uses `zip` and no index arithmetic, checked every small test.
- Almost every test has empty sheets, and 1 test has 8 · 10^4 sheets with about half of them empty, so the `size() - 1` loop meets an empty sheet early and crashes.
- Tests with readings from 1 to 3 have many equal neighbours, which catches `<=`.
- Tests where every sheet rises, and where the borders between sheets also rise, catch a loop that crosses into the next sheet.
- Tests with 10^5 sheets of 0 or 1 reading check that every answer is 0.
- Our judge reports a C++ program that is killed by a crash as a runtime error, so the `size() - 1` program is listed as RE. If the same bug read leftover memory instead of crashing, it would print a wrong count and get WA.

Common mistakes:

- Writing `i < v.size() - 1` in C++.
- Counting `<=` instead of `<`.
- Letting pairs cross from 1 sheet into the next.
- Forgetting to reset the count to 0 for each new sheet.

Related problems in this chapter: `remove-index-or-value` (another place where Java and C++ behave differently on the same-looking call) and `ledger-window-sum` (another place where the edge of a range needs care: the oldest entry must leave at exactly the right moment).

Interview follow-ups:

- **What if we want the longest run of rises in a row?** Keep a current run length: add 1 on a rise, reset to 0 otherwise, and remember the largest value. It is still 1 pass with O(1) memory.
- **What if we must also count falls and flat steps?** Use the same loop with 3 counters, 1 for `<`, 1 for `>` and 1 for `==`. Their sum is always `k - 1` for `k ≥ 1`, which is a nice check for your code.
- **What if the readings come as 1 stream and a sheet ends at a marker value?** Then the "previous reading" way fits even better: reset `prev` and the count at each marker, and print when the sheet ends.

**Revision card:** count `a[i] < a[i+1]` inside each sheet. In C++ write `for (size_t i = 0; i + 1 < a.size(); i++)`, never `i < a.size() - 1`: for an empty vector it wraps to about 1.8 · 10^19 and reads outside the vector (a crash: RE). In Java `a.length - 1` is a signed -1, so that loop is safe. Counting `<=` is WA, and letting a pair cross 2 sheets is WA.

**Never subtract from an unsigned size: write `i + 1 < n`, and an empty sheet is just 0.**
