## Problem

**You are given `n` whole numbers between −10^9 and 10^9. Print the smallest distance |a_i − a_j| between two different positions i ≠ j.**

```
Input:
7
52 17 90 31 64 40 95

Output:
5
```

The closest two scores are 90 and 95, which are 5 apart. No other two scores are as close: the next best pair is 31 and 40, which are 9 apart.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, say the constraint out loud: "n can be 2 · 10^5, so checking every pair is about 2 · 10^10 steps." That one sentence tells the interviewer you know the pair loop is dead, and why.

Break the statement into parts:

- **Two different positions.** i ≠ j. A score is not compared with itself. But two different teams can have the same score, and then the distance is 0.
- **Distance means |a_i − a_j|.** It is never negative. The order of the two does not matter: |3 − 10| = |10 − 3| = 7.
- **Values can be negative.** Penalties can push a score below 0, down to −10^9.
- **Only the distance.** We do not print which teams.

The shape of the solution, before we know it:

```
closest_gap(a) -> min over i != j of |a[i] - a[j]|
```

### Questions about the input

- How large is `n`? **Up to 2 · 10^5.** And at least 2, so there is always a pair.
- Can values repeat? **Yes.** Then the answer is 0.
- Can values be negative? **Yes**, down to −10^9.
- Is the input sorted? **No.** The order is random.

### Questions about the output

- What is the smallest answer? **0**, when two scores are equal.
- What is the largest answer? **2 · 10^9**, when n = 2 and the scores are −10^9 and 10^9.
- Does 2 · 10^9 fit in a 32-bit `int`? **Yes, but only just.** An `int` holds up to 2147483647, and 2000000000 is under it by about 1.5 · 10^8. If the values could reach ±1.1 · 10^9, it would not fit. Many people use `long long` / `long` here anyway, just to be safe, and so does our code.

Now turn the constraints into a speed limit, the way the lesson did.

| Idea | Steps at n = 2 · 10^5 | Time at 10^8 per second |
|---|---|---|
| every pair, O(n²) | about 2 · 10^10 | about 200 seconds |
| sort, then one pass, O(n log n) | about 3.6 · 10^6 | about 36 ms |

The lesson's table says it: n around 10^5 to 10^6 means O(n log n), and the typical idea there is sorting.

It helps to see where the line is. If n were at most 5000, the pair loop would make about 1.25 · 10^7 checks, and it would pass easily. At n = 10^4 it is 5 · 10^7, still fine. The setter chose 2 · 10^5 on purpose: 400 times more pairs than at 10^4, and well past the budget.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `52 17 90 31 64 40 95` → 5.

**Why this example?** It is the sample. The closest pair, 90 and 95, is not next to each other in the input, so a solution that only looks at neighbours in the input order fails.

**Example 2:** `10 50 12` → 2.

**Why this example?** It is the smallest case of the same trap. Neighbours in the input are (10, 50) and (50, 12), with distances 40 and 38. The real answer, 2, is between the first and the last number.

**Example 3:** `-7 12 -3 12 40` → 0.

**Why this example?** 12 appears twice. Two different positions with the same value give distance 0. It also has negative numbers, so the distance must be worked out with care: |−7 − (−3)| = 4.

**Example 4:** `-1000000000 1000000000` → 2000000000.

**Why this example?** It is the largest answer. It checks the type of the result, and it breaks any "infinity" that is too small, like starting the minimum at 10^9.

**Example 5:** `5 5 5 5` → 0.

**Why this example?** Every value is the same. It checks that a solution does not skip equal neighbours or treat "no change" as "no pair".

**Example 6:** `-3 3 -2 2` → 1.

**Why this example?** Signs mix. In the input order, 3 − (−3) = 6 and −2 − 3 = −5. A solution that forgets `abs` and skips the sort keeps −5 as its "smallest distance" and prints a negative number, which can never be a distance. Sorted, the list is −3 −2 2 3, the gaps are 1, 4 and 1, and the answer is 1.

Let's sort Example 1 and look at it again:

```
sorted:  17  31  40  52  64  90  95
gaps:      14   9  12  12  26   5
```

The smallest gap between neighbours is 5, the same as the answer. That is not luck.

Observations:

- After sorting, the closest pair is always **two neighbours**. We prove this below.
- So instead of n(n − 1) / 2 pairs, we only need to look at n − 1 neighbour gaps.
- In a sorted list, a[i + 1] − a[i] is never negative, so we do not even need `abs`. Write it in that order: a[i] − a[i + 1] would be 0 or negative, and the minimum of those would be the most negative gap, not the smallest distance.

### Brute force

Try every pair and keep the smallest distance:

```
best = |a[1] - a[0]|
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        best = min(best, |a[i] - a[j]|)
print best
```

It is correct: every pair is checked once. Count its steps: n(n − 1) / 2 pairs, which is about 2 · 10^10 for n = 2 · 10^5. At 10^8 steps per second, that is about 200 seconds. The time limit is 1 second.

> **Note:** You can stop early when you find distance 0, since nothing is smaller. That helps on lists with repeats, but the setter will include a large list of different values. Then the loop runs to the end. Count the worst case, not the lucky one.

The brute force is still our referee: on small lists, we compare the fast solution with it.

### Optimal

Sort the list. Then walk once over the neighbours and keep the smallest gap.

```
sort a
best = a[1] - a[0]
for i from 1 to n - 2:
    gap = a[i + 1] - a[i]
    if gap < best:
        best = gap
print best
```

Let's walk through Example 1 with this code. The sorted list is 17 31 40 52 64 90 95.

- First gap: 31 − 17 = 14. best = 14.
- 40 − 31 = 9. Smaller, so best = 9.
- 52 − 40 = 12. Not smaller.
- 64 − 52 = 12. Not smaller.
- 90 − 64 = 26. Not smaller.
- 95 − 90 = 5. Smaller, so best = 5.
- The answer is 5.

And Example 3, `-7 12 -3 12 40`. Sorted, it is −7 −3 12 12 40.

- First gap: −3 − (−7) = 4. best = 4.
- 12 − (−3) = 15. Not smaller.
- 12 − 12 = 0. Smaller, so best = 0.
- 40 − 12 = 28. Not smaller.
- The answer is 0.

**Why are neighbours enough?** Take a sorted list and any pair that is not side by side: positions i < k < j, with some k in between. Then

```
a[j] - a[i] = (a[j] - a[k]) + (a[k] - a[i])
```

Both brackets are 0 or more, because the list is sorted. So a[j] − a[i] is at least a[k] − a[i]. With real numbers from Example 1: 40 − 17 = (40 − 31) + (31 − 17) = 9 + 14 = 23, and 23 is bigger than both 9 and 14. In words: if you skip over a number, the distance can only grow, or stay the same. Repeat this until no number is skipped, and you reach a neighbour pair that is at least as close. So the smallest of all distances is always one of the n − 1 neighbour gaps.

Two more quick walks. Example 4, sorted −1000000000 1000000000: there is only one gap, 2000000000, and the loop body never runs, so best stays at that first gap. Example 5, sorted 5 5 5 5: the first gap is 0, and no later gap can be smaller, so the answer is 0.

The cost is O(n log n) for the sort and O(n) for the walk. At n = 2 · 10^5 the sort takes about 2 · 10^5 · 18 = 3.6 · 10^6 steps. That is far inside 10^8.

Now the tempting wrong turn. Sorting "feels" like extra work, so you may try to skip it: walk the list in the input order and take |a[i + 1] − a[i]|. **But this gives the wrong answer!** Look at Example 2: `10 50 12`. The input neighbours give 40 and 38, so this prints 38. The correct answer is 2, between 10 and 12, which are not next to each other in the input. On the sample it fails too: the input neighbours of 52 17 90 31 64 40 95 give 35, 73, 59, 33, 24 and 55, so it prints 24 instead of 5. The proof above needs the list to be sorted. Without the sort, neighbours mean nothing.

Could we do better than O(n log n)? There are clever O(n) methods for this question, but they use hashing and random choices and are much harder to write. For n = 2 · 10^5, O(n log n) is a few million steps. The constraints do not ask for more, so the simple sort is the right tool.

A second wrong turn is about "infinity". If you start with `best = 1e9`, thinking "no gap is bigger than that", Example 4 prints 1000000000 instead of 2000000000. Start with the first real gap, a[1] − a[0], as our code does. Then there is no made-up value at all.

> **Note:** In C++, `abs` on a `long long` should be `llabs` or `std::abs` from `<cstdlib>`. The old C `abs` takes an `int` and can cut the value. After sorting you need no `abs` at all, which removes the question.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Is the list sorted **by value**, from small to large?
- Does the loop look at every neighbour pair, from (a[0], a[1]) to (a[n − 2], a[n − 1])?
- Is `best` started from a real gap, not a guessed "infinity"?
- Is the input read fast? 2 · 10^5 numbers: `ios::sync_with_stdio(false)` in C++, `BufferedReader` with `StreamTokenizer` in Java.
- Are negative numbers read correctly? `cin`, `scanf` and `StreamTokenizer` all read the minus sign. `StreamTokenizer` gives a `double`, which is exact for every whole number up to 2^53, so 10^9 is safe.

[[code-tabs]]

The sort itself is where the languages differ most:

- **C++:** `std::sort` is O(n log n) in every case. Use `vector<long long>`.
- **Java:** `Arrays.sort` on a `long[]` is a fast quicksort. It is O(n log n) on normal data. A few judges have special tests that slow it down; if you meet one, shuffle the array first or sort a `Long[]`, which uses a merge sort.
- **Python:** `list.sort()` is O(n log n) and fast for 2 · 10^5 numbers.
- **JavaScript:** be careful. `[10, 9, 1].sort()` gives `[1, 10, 9]`, because a plain array sorts as **text**. Pass a compare function, `(x, y) => x - y`, or use a `Float64Array`, which sorts by value. Our code uses the second.
- **C:** `qsort` with a compare function. Compare with `<` and `>`, not by returning `x - y`: for values near ±10^9 the subtraction can pass the range of `int`.

> **Note:** Sorting changes the order of the input. Here that is fine, because we only need the distance. If the problem asked for the original positions of the pair, you would sort pairs of (value, position) instead.

## Testing / Reflection

Let's run the code on the sample and watch `best` shrink as we walk the sorted neighbours.

[[visual:closest-dry-run]]

The sorted gaps are 14, 9, 12, 12, 26 and 5. `best` drops twice: first to 9, then to 5 at the very last pair. A solution that stopped early, or skipped the last pair, would print 9. Notice also what the dry run does not do: it never compares 17 with 95, or 31 with 64. Those 15 pairs that are not neighbours are never looked at, and the proof says they never needed to be.

**Time complexity:** O(n log n) for the sort plus O(n) for the walk: about 3.6 · 10^6 steps at n = 2 · 10^5. The pair loop was O(n²), about 2 · 10^10.

**Space complexity:** O(n) for the list. The sort works in place in C++, Java and Python.

Interesting observations:

- **Sorting turns a question about all pairs into a question about neighbours.** This is one of the most common uses of sorting in contests.
- **The constraint was the hint.** n ≤ 2 · 10^5 is too big for O(n²) and very comfortable for O(n log n). When you see it, ask: "can sorting help?"
- **The sort is the expensive part.** The walk is n − 1 subtractions; the sort is about n log₂ n comparisons, 18 times more at this n. When an O(n log n) solution is slow, the sort is rarely the problem, but slow input reading often is.
- **Ties are easy to miss.** With repeats the answer is 0. Equal numbers end up side by side after sorting, so the same walk finds them.
- **The largest answer fits in `int`, but barely.** 2 · 10^9 < 2147483647. Know the margin, then choose the type on purpose.

How we tested it:

- The brute force checked many small random lists, with repeats and negatives.
- Lists where the closest pair is far apart in the input, so skipping the sort fails.
- n = 2 with −10^9 and 10^9, so a small "infinity" fails.
- Lists that are sorted up, sorted down, all equal, all negative.
- Large lists of different values, so that the pair loop has to run to the end.
- Large lists full of repeats, where the answer is 0 and the equal values are far apart in the input.

Common mistakes:

- Checking every pair (too slow).
- Comparing neighbours without sorting.
- Starting `best` at a made-up value that is too small.
- Sorting a JavaScript array without a compare function.
- Subtracting in the wrong order, a[i] − a[i + 1], which gives gaps that are 0 or negative.

Related problems in this chapter: `pair-sum-target-exists` (another pair question where the constraints rule out the pair loop) and `count-inversions-small` (where n is small enough that checking every pair is allowed).

Interview follow-ups:

- **What about the largest distance?** That is just max − min. No sort is needed: one pass, O(n).
- **What if you must print the two scores?** Remember the position i where `best` was last made smaller. The pair is a[i] and a[i + 1] of the sorted list.
- **How many pairs have the smallest distance?** After the walk, make a second pass over the neighbours and count the gaps equal to `best`. When `best` is more than 0 this is the full count: two pairs at the same smallest distance must both be neighbour pairs. If `best` is 0 and a value appears k times, those k equal values form k(k − 1) / 2 pairs, not k − 1, so count runs of equal values instead. For `5 5 5 5` the run has k = 4, so there are 4 · 3 / 2 = 6 pairs at distance 0.
- **What if the two scores must come from two different leagues?** Sort both lists. Put one finger at the start of each. Compare the two current values, record their distance, and move the finger on the smaller value forward. Each step moves one finger, so the walk is O(n + m) after the two sorts. For leagues 1 8 20 and 6 15, the checks are 1 and 6, then 8 and 6, then 8 and 15, then 20 and 15: the distances are 5, 2, 7 and 5, so the answer is 2.
- **What if the numbers arrive one at a time, and after each one you must print the current answer?** Then you need a structure that keeps the numbers sorted as they come, like a balanced tree or `std::set`. Each new number only has to be compared with the number just below it and the number just above it, by the same proof. For example, if the set holds 10 30 70 and 33 arrives, only 30 and 70 matter: 33 − 30 = 3, which is the new answer. Each step costs O(log n).

**Revision card:** sort, then the answer is the smallest gap a[i + 1] − a[i]; neighbours are enough because skipping a number never makes a pair closer; O(n log n); start from the first real gap; 2 · 10^9 fits in `int`, but `long long` / `long` is the safe habit.

**When every pair looks necessary, sort first and ask which pairs can still win.**
