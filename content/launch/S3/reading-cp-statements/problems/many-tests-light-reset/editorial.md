## Problem

**There are `t` buses. Each bus has a log of `n` tickets with stop codes from 1 to 10^6. For each bus, print the stop code on the most tickets (the smallest code on a tie) and how many tickets it is on. All the buses together have at most 2 · 10^5 tickets.**

```
Input:
3
5
4 7 4 9 7
1
1000000
6
2 2 3 3 3 2

Output:
4 2
1000000 1
2 3
```

Bus 1 has 2 tickets for stop 4 and 2 for stop 7, so the smaller code 4 wins. Bus 2 has 1 ticket. Bus 3 has 3 tickets for stop 2 and 3 for stop 3, so 2 wins.

## Understand The Problem

**Reading the statement.** The counting here is easy. This problem is about reading the input format and the limits the way a contest statement means them. 4 short phrases decide the whole solution, and each wrong solution below comes from reading 1 of them too fast.

In our own words: Farhan has `t` separate ticket logs, 1 per bus. For each log he wants the most common number and how often it appears. If 2 numbers are equally common, the smaller number wins.

Now the phrases, 1 by 1:

- **"`t` buses (test cases)".** The input holds many small problems, 1 after another. This is the usual shape of a contest input: first `t`, then each test case in its own block. Our program solves the same task `t` times, and every answer goes on its own line.
- **"the sum of `n` over all buses is at most 2 · 10^5".** This is the most important line of the statement. It does not say "each bus has at most 2 · 10^5 tickets" and stop there. It says the tickets of **all** buses together are at most 2 · 10^5. So if there are 10^5 buses, most of them are tiny, often with 1 or 2 tickets.
- **"a number from 1 to 10^6".** The stop codes are values, not positions. A code can be 999999 on a bus that has only 2 tickets.
- **"Each bus is a separate log".** A ticket of bus 1 never counts for bus 2. Whatever we remember about 1 bus must be forgotten before the next one.

Then the tie rule: **"the smallest of those codes"**. So every line has exactly 1 correct answer.

Now let's turn the limits into a budget. A good program does about 10^8 simple steps in 1 second.

- `t` is up to 10^5.
- A code is up to 10^6, so a count table indexed by code has 10^6 + 1 cells.
- `t · 10^6 = 10^11`. Any plan that touches the whole table once per bus is about 1000 times too slow.
- The sum of `n` is up to 2 · 10^5. A plan that does a few steps per ticket does about 10^6 steps in all: very fast.

So the rule for this problem is simple: **the work for 1 bus must depend on that bus's `n`, not on 10^6 and not on `t`.**

Questions about the output:

- What do we print? `t` lines, in the input order, each with 2 numbers: the code and its count.
- Can a bus have no answer? No. Every bus has `n ≥ 1` tickets.

> **Note:** When a statement says "the sum of `n` over all test cases does not exceed X", it is giving you a promise and a warning together. The promise: the total input is small. The warning: `t` can be large, so any fixed cost per test case is multiplied by `t`.

## Coming Up With The Solution

We work small examples by hand first. Each example below is chosen to break 1 particular wrong reading.

**Example 1:** sample 1, the 3 buses `4 7 4 9 7`, `1000000` and `2 2 3 3 3 2`.

**Why this example?** It checks the tie rule twice and the largest code once. In bus 1 the counts are 4 → 2, 7 → 2, 9 → 1. 2 codes share the top count, and the statement says the smaller code wins, so we print `4 2`. In bus 3, both 2 and 3 have 3 tickets, and we print `2 3`. Bus 2 has the code 1000000, so the table needs a cell with index 10^6: a table of size exactly 10^6 would be 1 cell short.

**Example 2:** sample 2, the buses `5 5 8 8` and `8 6 6`.

**Why this example?** It tests "each bus is a separate log". Bus 1 gives `5 2`: a tie between 5 and 8, smaller code. Bus 2 alone has stop 8 once and stop 6 twice, so the answer is `6 2`. Now imagine a program that forgot to clear its counts after bus 1. Then stop 8 already has 2 tickets when bus 2 starts, and its third ticket makes 3. That program prints `8 3`. The mistake is invisible on a single bus and shows up at once on the second.

**Example 3:** the buses `1 2 3` and `3 2 1`.

**Why this example?** It tests a quieter mistake: clearing the wrong cells. After bus 1, the cells `cnt[1]`, `cnt[2]` and `cnt[3]` hold 1 each. Suppose a program clears "the first `n` cells", that is `cnt[0]`, `cnt[1]` and `cnt[2]`. Then `cnt[3]` still holds 1. In bus 2 the first ticket is stop 3, and its count becomes 2. Every other code ends at 1. The program prints `3 2` instead of `1 1`.

Edge cases, written down before any code:

- 1 bus with 1 ticket: the answer is that code with count 1.
- Every code on the same number of tickets: the smallest code wins.
- The same bus repeated several times: every answer must be the same.
- Codes 1 and 10^6: the 2 ends of the table.
- 10^5 buses with 1 ticket each: the case that punishes any fixed cost per bus.
- 1 bus with 2 · 10^5 tickets all for 1 code: the count reaches 2 · 10^5.

### Brute force

The most literal plan: for every bus, start with a clean table of 10^6 + 1 zeros, count the codes, and pick the best.

```
for each bus:
    cnt = 10^6 + 1 zeros          # or memset(cnt, 0, sizeof cnt)
    for each code x of the bus: cnt[x] += 1
    best = the code with the largest cnt, smallest code on a tie
    print best, cnt[best]
```

It is clearly correct. Every bus starts from nothing, so nothing leaks from 1 bus to the next. But look at its cost. Making or clearing the table costs 10^6 steps, and it happens `t` times. With `t = 10^5`, that is 10^11 steps before we even read a ticket. Our C++ version with `memset` took 17.9 seconds on a test with 10^5 buses of 1 ticket each. The fast solution takes 0.02 seconds on the same test.

There is another brute force that is plainly correct and not slow at all: a fresh dictionary (`map`, `HashMap`, `dict`) for each bus. A new empty dictionary costs almost nothing to make, and it only grows with the codes that really appear. Our checker program, `brute.py`, does exactly this. So the trouble is not "a table per bus". The trouble is a table **of size 10^6** per bus.

### Optimal

Look at the table right after a bus is counted. Which cells are not 0? Only the cells of codes that appeared in this bus. A bus with `n` tickets touches at most `n` cells. All the other 10^6 cells are still 0. Clearing them again is pure waste.

So we keep 1 table for the whole program, made once, and after each bus we clear only what this bus touched:

```
cnt = 10^6 + 1 zeros               # once, before the first bus
for each bus:
    best_v = 0, best_c = 0
    for each code x of the bus:
        cnt[x] += 1
        c = cnt[x]
        if c > best_c or (c == best_c and x < best_v):
            best_v = x, best_c = c
    print best_v, best_c
    for each code x of the bus:
        cnt[x] = 0
```

Why is it correct? We keep 1 promise: **at the start of every bus, the whole table is 0**. It is true before the first bus, because we made the table with zeros. If it is true at the start of a bus, then during the bus only cells of this bus's codes change. The second loop sets each of those cells back to 0. A code that appears 3 times is set to 0 three times, which is harmless. So at the start of the next bus the table is all 0 again. With that promise, each bus is counted exactly as if it had a fresh table, which is the brute force.

Why does the running best give the right answer? Counts only go up during a bus. Let the final top count be `C`. Every code with final count `C` reaches `C` at some ticket, and at that moment it is compared with the current best. The current best never has a count above `C`. So the code takes over if its code is smaller, or if the best's count is still below `C`. A code that never reaches `C` can be the best only until some code reaches `C`. So at the end `best_c = C`, and `best_v` is the smallest code that reached `C`.

On Example 2: bus 1 counts 5 → 1, 5 → 2, 8 → 1, 8 → 2. The best becomes 5 with 1, then 5 with 2. When 8 reaches 2 it ties, but 8 is not smaller than 5, so 5 stays. We print `5 2` and clear `cnt[5]` twice and `cnt[8]` twice. Bus 2 starts clean: 8 → 1 (best 8 with 1), 6 → 1 (tie, 6 is smaller, best 6 with 1), 6 → 2 (best 6 with 2). We print `6 2`.

The cost: each ticket is visited twice, once to count and once to clear. Over all buses that is 2 · (sum of `n`) ≤ 4 · 10^5 steps. The table is made once: 10^6 steps. Nothing depends on `t` alone.

**Wrong turn 1: clear the first `n` cells.** The words "reset only `n`" sound like "reset `n` cells", and the first `n` cells are the easiest to write: `for i in 0..n-1: cnt[i] = 0`. **But this gives the wrong answer!** The cells a bus used are indexed by its **codes**, not by the positions 0, 1, 2 in its list. On Example 3 it clears `cnt[0]`, `cnt[1]` and `cnt[2]`, while `cnt[3]` keeps a 1, and bus 2 prints `3 2` instead of `1 1`. On sample 2 it clears `cnt[0..3]` after bus 1 and keeps the 2 tickets of stop 8, so it prints `8 3`. It passes any test where every code happens to be below `n`, which is why it can survive a few small tests.

**Wrong turn 2: no clearing at all.** The program reads the input format, sees `t`, wraps the old single-bus code in a loop, and forgets that the table now lives across buses. On sample 2 it prints `8 3` for bus 2. This is the most common mistake on multi-test problems, and the samples usually catch it, if you run them.

**Wrong turn 3: clear the whole table every time.** This is the brute force with `memset`. Correct output, but 10^11 steps. The same trap exists in every language: `Arrays.fill(cnt, 0)` in Java, `cnt = [0] * (10**6 + 1)` inside the loop in Python, `vector<int> cnt(1000001)` inside the loop in C++. Each 1 looks like a single line, and each 1 costs 10^6 steps per bus.

> **Note:** A line that looks cheap is not always cheap. `memset`, `fill`, `assign` and making a new list of size `M` all cost `M` steps. Inside a loop that runs `t` times, multiply.

**A dictionary per bus is fine.** A new `unordered_map<int,int>` (C++), `HashMap<Integer,Integer>` (Java) or `dict` (Python) for each bus does only `O(n)` work, so it passes. It is slower than the array by a constant factor, but well within the limit here. 1 caution in C++: calling `clear()` on the same `unordered_map` again and again is not always cheap. In the common GCC library, `clear()` also wipes the whole bucket array, and that array does not shrink after a big bus. A big bus followed by 10^5 tiny buses can then cost a lot. Making a new map inside the loop avoids this.

**C++ details.** Declare the table as a global `static int cnt[1000001];`. Globals start as 0, and a 4 MB array inside `main` sits on the stack, which is 1 MB by default on some systems. Use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and build the output in 1 string.

**Java details.** A `static int[] cnt = new int[1000001];` is made once and starts at 0. Read with a fast reader: the input can have 3 · 10^5 lines, and `Scanner` is too slow for that. Collect the output in a `StringBuilder` and print it once.

**Python details.** Make `cnt = [0] * (10**6 + 1)` once, at the top. Read all input with `sys.stdin.buffer.read().split()` and walk an index through the tokens; reading line by line with `input()` 3 · 10^5 times is slow.

## Writing The Solution

Before typing, a short checklist from the statement:

- Is the table made once, outside the loop over buses?
- Does the table have 10^6 + 1 cells, so that index 10^6 exists?
- After each bus, are exactly the cells of this bus's codes cleared?
- Is the tie rule `c == best_c and x < best_v`, so the smaller code wins?
- Does every bus print exactly 1 line, in the input order?

We keep the codes of the current bus in a small list, because we need them twice: once to count and once to clear. In C++ we reuse 1 `vector<int>` with `resize(n)`, so no memory is allocated per bus beyond what the vector already holds.

[[code-tabs]]

The C++ code keeps `cnt` as a global array and `vals` as a reused vector. The Java code reads bytes with its own small reader and keeps `cnt` as a static array. The Python code walks through the tokens with an index `pos`; `vals` is a slice of the tokens of 1 bus, read twice. All 3 print through 1 buffer at the end.

## Testing / Reflection

Let's watch the code on 2 tiny buses: `5 8 5` and `8 6`.

[[visual:light-reset-dry-run]]

Bus 1: stop 5 gets count 1 and becomes the best. Stop 8 gets count 1, a tie, but 8 is not smaller, so 5 stays. Stop 5 gets count 2: the new best is 5 with 2. The line `5 2` is printed. Then the clearing loop visits 5, 8 and 5 again and sets their cells to 0. Bus 2: stop 8 gets count 1, not 2, because its cell was cleared. Stop 6 gets count 1, ties, and wins because 6 is smaller than 8. The line `6 1` is printed, and the cells of 8 and 6 are cleared. The table is all 0 again, ready for a next bus.

First, run all 3 samples and compare them character by character. Sample 2 alone catches 2 of our 3 wrong solutions. Then check the edge cases by hand:

- `1 2 3` then `3 2 1`: both answers are `1 1`. A program that clears cells 0..n-1 prints `3 2` for the second bus.
- `7 7` 3 times: every answer is `7 2`. Without clearing, the answers grow: `7 2`, `7 4`, `7 6`.
- `6 5 4 6 5 4`: a 3-way tie at count 2, and the answer is `4 2`.

Then the stress test: the brute force with a fresh dictionary against our fast solution, on many tiny random inputs with codes from 1 to 6, so ties and repeats are everywhere.

```
for i in $(seq 1 300); do
  echo "$i 6 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Our solution agreed on all 300. For the time limit, the test that matters is not the biggest bus but the most buses: 10^5 buses with 1 ticket each. Our solution took 0.02 seconds there, and the `memset` version took 17.9 seconds.

> **Note:** On a multi-test problem, always build 2 kinds of big test: 1 huge test case, and the largest possible number of tiny test cases. They catch different mistakes. The first catches slow work per element; the second catches fixed work per test case.

**Time complexity:** O(10^6 + sum of `n`). The table is made once, and each ticket is visited twice.

**Space complexity:** O(10^6) for the table, plus O(`n`) for the codes of the current bus.

Interesting observations:

- **Clean only what you dirtied.** The cells a test case changed are exactly the cells you can find again from its input. This idea works for any reused array: counts, "visited" marks, distances.
- **Positions are not values.** `cnt` is indexed by a code, so the cells to clear are `cnt[a_i]`, not `cnt[i]`.
- **The sum limit is a budget for all tests together.** It allows `O(n)` per test, and it forbids `O(M)` per test for a big fixed `M`.

Common mistakes:

- Clearing the whole table per test case (TLE).
- Not clearing at all (WA on the second test case).
- Clearing cells 0..n-1 instead of the used values (WA).
- A table of size 10^6, 1 cell short for the code 10^6.
- `<=` instead of `<` when comparing codes on a tie: then the larger code wins.

Related problems in this chapter: `is-it-a-permutation` (another per-test table that must be cleaned with care) and `yes-in-any-case` (many test cases, 1 short answer each).

Interview follow-ups:

- **What if codes go up to 10^9?** A table of 10^9 cells does not fit in memory. Use a dictionary per test, or sort the codes of 1 bus and count runs of equal values: `O(n log n)` per bus, which still sums to a small total.
- **Can we avoid the clearing loop?** Yes, with a stamp. Keep a second array `seen[x]` holding the number of the last bus that touched `x`. When a ticket for `x` arrives and `seen[x]` is not the current bus, treat `cnt[x]` as 0 and set `seen[x]` to the current bus. The table is then never cleared at all.
- **What if we must print every code with the top count?** Count as before, then walk the codes of the bus once more and collect the codes with `cnt[x] == best_c`, each 1 once, sorted.
- **What if a single bus has 10^6 tickets but there is only 1 bus?** Then clearing the whole table once is fine. The danger is always the product of a fixed cost and `t`.

**Before you clear an array between test cases, ask which cells this test case actually changed, and clear only those.**
