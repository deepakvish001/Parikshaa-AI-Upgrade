## Problem

**Given `n` different ping times in any order, sort them and print the largest gap between 2 neighbouring pings, with the 2 times of the first pair that has it.**

```
Input:
6
70 -5 40 -30 75 25

Output:
30 -5 25
```

In time order the pings are -30, -5, 25, 40, 70 and 75. The gaps between neighbours are 25, 30, 15, 30 and 5. The largest gap is 30, and it appears 2 times: from -5 to 25, and from 40 to 70. The first of these pairs in time is -5 and 25.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The log is not in time order.** The pings came over 2 radio links, so the order of the input means nothing.
- **A silence is between 2 pings that follow each other in time.** No other ping may lie between them. So we compare neighbours on the timeline, not neighbours in the input.
- **Times can be negative.** A ping from the test run before the switch-on has a negative time. A gap is still "later time minus earlier time", always positive.
- **All times are different.** The statement promises it. So every gap is at least 1.
- **A tie goes to the first pair in time.** If 2 silences are equally long, we print the earlier one.

The shape of the solution, before we know it:

```
read the times -> sort -> look at each pair of neighbours -> keep the first largest gap -> print
```

> **Note:** "All times are different" is a promise about the input. A careful program can check such a promise with `assert` while you test it on your machine. If the check ever fails, you learn that your own test file is broken, or that you misread the statement, long before the judge says "wrong answer".

### Questions about the input

- How many pings? **From 2 to 10^5.** Sorting 10^5 numbers takes a few milliseconds.
- How big is a time? **From -2 · 10^9 to 2 · 10^9.** Each time fits in an `int`, whose limit is 2147483647.
- How big is a gap? This is the trap. The largest gap is 2 · 10^9 - (-2 · 10^9) = 4 · 10^9, almost twice the `int` limit. So the gap needs `long long` in C++ and `long` in Java, even though every time fits in `int`.

### Questions about the output

- What is printed? **1 line, 3 numbers**: the gap, the earlier time and the later time of the first pair.
- Can the printed times be negative? **Yes.** Only the gap is always positive.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** `70 -5 40 -30 75 25` → `30 -5 25`.

**Why this example?** The input is shuffled, so comparing neighbours in the input gives nonsense: 70 and -5 are not neighbours in time. It has negative times. And the largest gap appears 2 times, so the "first pair" rule decides the answer.

**Example 2:** `-2000000000 2000000000 1500000000` → `3500000000 -2000000000 1500000000`.

**Why this example?** Every time fits in an `int`, but the gap from -2000000000 to 1500000000 is 3500000000, which does not. A program that subtracts in `int` gets a negative number here and picks the wrong gap.

**Example 3:** `10 1 7 4` → `3 1 4`.

**Why this example?** After sorting, the times are 1, 4, 7, 10, and all 3 gaps are equal. Every pair is "the largest", so only the tie rule picks the answer: the first pair, 1 and 4.

What did we do by hand? We **wrote the times in increasing order** first. Then we **walked along the line from left to right** and measured each step. We kept the biggest step we had seen, and when a later step was only equal, we did not change our mind.

Observations:

- A silence with no ping inside it is always between 2 neighbours of the sorted list. If 2 pings are not neighbours, some ping lies between them, so that is not 1 silence but 2 or more.
- So after sorting there are exactly `n - 1` candidate gaps.
- "Keep the first" means: replace the best only when a gap is **strictly** bigger.

### Brute force

Let's first write something we are sure is correct without sorting. For each time `x`, the next ping in time is the smallest time that is bigger than `x`.

```
best = none
for x in all times, in increasing order:
    y = the smallest time bigger than x     (scan all n times)
    if there is no such y: skip
    if best is none or y - x > best.gap:
        best = (y - x, x, y)
print best
```

This follows the definition directly: the pair `(x, y)` has no ping between them, by the choice of `y`. Trying the `x` in increasing order and replacing only on "bigger" keeps the first pair. But for each of the `n` times it scans all `n` times, so it is O(n^2): 10^10 steps for 10^5 pings. We keep it as a checker for small tests.

> **Note:** "The smallest time bigger than `x`" is exactly the time right after `x` in the sorted list. The brute force searches for it again and again. Sorting once puts every such pair side by side.

### Optimal

Here is the plan.

```
sort t
best = 0, a = 0, b = 0
for i = 1 to n - 1:
    assert t[i] != t[i - 1]        # the promise: all times different
    g = t[i] - t[i - 1]            # a 64-bit subtraction
    if g > best: best = g, a = t[i - 1], b = t[i]
print best, a, b
```

Why is this correct? After sorting, `t[i - 1]` and `t[i]` are neighbours in time, and every silence is one of these `n - 1` pairs, as we saw. The loop visits them from the earliest to the latest. `best` starts at 0, and every gap is at least 1 because the times are different, so the first gap always replaces it. After that, `best` changes only when a gap is strictly bigger. So when 2 pairs share the largest gap, the earlier one arrives first, sets `best`, and the later one, being only equal, does not replace it.

What does "first pair" mean after sorting? The statement says "the earliest in time". After sorting, a pair further left in the list has both of its times smaller than a pair further right, so "earlier in time" and "earlier in the loop" are the same thing. That is why the tie rule fits the loop so neatly. If the statement had asked for the first pair in the order of the log instead, sorting would lose that order, and we would have to sort pairs of (time, position in the log) and compare positions on a tie.

Now the tempting wrong turn. The input is already a list of times, and "neighbours" sounds like "next to each other in the list". So someone skips the sort and compares each time with the one before it in the log. On Example 1 the input pairs are (70, -5), (-5, 40), (40, -30), (-30, 75) and (75, 25). Their distances are 75, 45, 70, 105 and 50. The program prints `105 -30 75`. **But this gives the wrong answer!** Between -30 and 75 there are 4 other pings, so that is not a silence at all. The log order is the order the radios delivered the pings, not the order in time.

The second wrong turn is the type. Every time fits in an `int`, so `vector<int>` and `int g = t[i] - t[i - 1]` look fine. On Example 2 the sorted times are -2000000000, 1500000000 and 2000000000. The first gap should be 3500000000. In an `int` it wraps around by 2^32 = 4294967296 and becomes 3500000000 - 4294967296 = -794967296. That is less than the best so far, so it is ignored. The second gap, 500000000, fits, and becomes the answer: `500000000 1500000000 2000000000`. Nothing crashes. In C++ signed overflow is undefined behaviour, so the compiler does not even promise the wrap. Only the type `long long` makes it right. Note also that a gap of exactly 2^31 = 2147483648, 1 more than the `int` limit, already breaks it; our edge tests have that case.

The third wrong turn is 1 character: `if (g >= best)`. It looks harmless, and on most inputs the largest gap is unique, so it passes. On Example 1, the gap 30 from 40 to 70 is equal to the best, `>=` is true, and it replaces the first pair. The program prints `30 40 70`. "The first pair" needs `>`.

**C++.** The reference reads the times into a `vector<long long>`, sorts with `sort`, and keeps `best`, `a` and `b` as `long long`. The `assert` comes from `<cassert>` (part of `bits/stdc++.h`). It is active unless the program is compiled with `-DNDEBUG`. The judge compiles with `g++ -O2` and no `-DNDEBUG`, so the check runs there too, and it costs only 1 comparison per pair.

**Java.** `long[]` and `Arrays.sort`. Java also has `assert`, but it is **switched off by default**. It runs only when the program is started with `java -ea Main`. The judge starts Java without `-ea`, so in Java the `assert` line is a check for your own machine and does nothing on the judge. If you want a check that also runs on the judge, write an explicit `if (...) throw new IllegalStateException(...)`. Our reference uses `assert`, because the promise is part of the statement and there is no reason to pay for it on the judge.

**Python.** `sorted` and plain integers, which never overflow. Python's `assert` runs by default; it is skipped only when Python is started with `-O`. A failed `assert` stops the program with `AssertionError` and the message after the comma.

**JavaScript.** The gap is at most 4 · 10^9, far below 2^53, so plain numbers are exact. The reference puts the times in a `Float64Array`, whose `sort()` compares numbers. A plain array's `sort()` with no compare function would sort them as text, so `10` would come before `4`: always pass `(x, y) => x - y` for a plain array.

**C.** `qsort` with a compare function that returns `(a > b) - (a < b)`. The shorter `return a - b;` is a trap of its own: with values up to 2 · 10^9 the difference can overflow an `int` return value and give the wrong sign.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Are the times sorted before any gap is measured?
- Is the gap computed in `long long` (C++) or `long` (Java)?
- Is the best replaced only on `>`, so a tie keeps the first pair?
- Are the printed times the earlier one first, then the later one?
- Do negative times read and print correctly?

[[code-tabs]]

The C++ code sorts a `vector<long long>`, then walks the `n - 1` neighbour pairs once, with an `assert` that each pair differs. The Java code does the same with `long[]` and `Arrays.sort`, and its `assert` works only under `java -ea`. The Python version is the same plan with `sorted`.

## Testing / Reflection

Let's run the code on sample 1 and watch the gaps.

[[visual:gaps-dry-run]]

After sorting, the times are -30, -5, 25, 40, 70, 75. The first gap, from -30 to -5, is 25, bigger than 0, so the best becomes 25. The next gap, from -5 to 25, is 30, bigger, so the best becomes 30 with the pair -5 and 25. Then 15 is smaller. Then the gap from 40 to 70 is 30 again: equal, not bigger, so nothing changes. That is the moment where `>=` would go wrong. The last gap, 5, is smaller. The program prints `30 -5 25`.

### How the tools catch it

The 3 wrong programs and the `assert` show 4 different tools at work. Save the samples as `in1.txt`, `in2.txt` and `in3.txt`.

First, the overflow. `-Wall -Wextra` print nothing for the `int` program: the subtraction of 2 `int` values is legal C++. But the sanitizer sees it happen at run time:

```
g++ -std=c++17 -g -Wall -Wextra -fsanitize=address,undefined main.cpp -o main
./main < in2.txt
```

```
main.cpp:17:31: runtime error: signed integer overflow: 1500000000 - -2000000000 cannot be represented in type 'int'
```

Line 17 is `int g = t[i] - t[i - 1];`. The message even prints the 2 numbers. On sample 1, where every gap is small, the same build prints no error at all. That is why the samples include a case with huge times, and why you should add one to your own tests.

Second, the `assert`. Make a broken input on purpose, with 2 pings at the same second, `4` and `9 5 -3 5`, and save it as `dup.txt`. The C++ reference, built with `-g`, stops at once:

```
main: main.cpp:17: int main(): Assertion `t[i] != t[i - 1]' failed.
```

Built with `-DNDEBUG`, the same program says nothing and prints `8 -3 5`. In Java the difference is between 2 ways of starting the same `Main.class`. `java Main < dup.txt` prints `8 -3 5`. `java -ea Main < dup.txt` prints:

```
Exception in thread "main" java.lang.AssertionError: 2 pings at the same second: 5
	at Main.main(Main.java:15)
```

So when you test Java on your machine, always type `-ea`. Python needs nothing extra and prints `AssertionError: 2 pings at the same second: 5`.

Third, the tie. No tool can know that you wanted the first pair, so the debugger helps. Compile the `>=` program with `-g`, start `gdb ./main`, type `break 16`, `run < in1.txt`, then `watch a` and `delete 1`, so that gdb stops only when `a` changes. The 3rd stop shows:

```
Old value = -5
New value = 40
```

At that moment `print g` and `print best` both show `30`. A gap that only equals the best has just replaced the first pair. That is the bug, seen as it happens.

Fourth, the missing sort is caught by thinking, helped by 1 print. In gdb, `print t` right after reading shows `{70, -5, 40, -30, 75, 25}`. The loop then compares 70 with -5, which are not neighbours in time. A list that should be sorted but is not is easy to see once you look at it.

> **Note:** Use `assert` for promises about the input and for facts your code relies on, like "the list is sorted here". In C++ it is on by default and costs almost nothing. In Java remember `-ea` on your machine, and remember that the judge will not run it.

**Time complexity:** O(n log n) for the sort. The walk over the neighbours is O(n).

**Space complexity:** O(n) for the times.

Interesting observations:

- **Only neighbours in sorted order can be a silence.** Any other pair has a ping between them.
- **A difference needs 1 more bit than its parts.** Times in `-2 · 10^9..2 · 10^9` fit in `int`, their difference does not.
- **`>` keeps the first, `>=` keeps the last.** Decide which one the statement wants before you type.
- **`assert` is on in C++ and Python, off in Java unless `-ea`.** It is a testing tool, not a way to handle bad input on the judge.

How we tested it:

- The brute force, which finds each next ping by scanning, checked every small test.
- Times in 2 groups, near -2 · 10^9 and near 2 · 10^9, make the largest gap close to 4 · 10^9; a gap of exactly 2^31 is an edge test.
- Times on a grid of equal steps with some points removed make several pairs share the largest gap.
- Shuffled inputs catch the missing sort; sorted and reversed inputs check that sorting does no harm.
- 10^5 times in a narrow range test the speed of reading and sorting.

Common mistakes:

- Comparing neighbours in the input instead of in sorted order.
- An `int` gap, or `abs` of an `int` difference, which overflows before `abs` even runs.
- `>=` in place of `>`.
- Printing the later time first.
- Trusting `assert` in Java on the judge.

Related problems in this chapter: `robot-wall-bumps` (checking that an index is valid before using it) and `overflowing-area-total` (more values that fit in `int` while their results do not).

Interview follow-ups:

- **What if 2 pings can have the same time?** Then a gap of 0 is possible. Drop the `assert`, and the plan still works: equal neighbours give gap 0, which never beats a real silence. If all pings are at the same time, the answer is `0` with the first pair.
- **What if you want the shortest silence instead?** Same sort, same walk, keep the smallest gap with `<`. That is a classic: the closest pair on a line is always a pair of neighbours after sorting.
- **What if the times are too many to sort, but you know they lie in a small range?** Mark each time in an array over the range, then walk the array and measure the distances between marks: O(range) instead of O(n log n).

**Revision card:** for the largest gap between neighbours in time, sort, then walk the `n - 1` neighbour pairs with a 64-bit gap, and replace the best only on `>`, so the first pair stays. Check promises like "all different" with `assert`: on in C++ (unless `-DNDEBUG`) and Python, but in Java only with `java -ea`, which the judge does not use.

**Sort first, subtract in 64 bits, keep the first best with `>`, and let `assert` guard the promises while you test.**
