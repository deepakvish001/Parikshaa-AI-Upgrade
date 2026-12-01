## Problem

**Given the scores of `n` teams in seating order, print every team's dense rank in the same order. The dense rank of a score is 1 + the number of different scores larger than it, so equal scores share a rank and no rank number is skipped.**

```
Input:
5
70 85 70 100 85

Output:
3 2 3 1 2
```

The different scores are 100, 85 and 70. 100 is the highest, so it is rank 1. 85 has 1 different score above it, so it is rank 2. 70 has 2 different scores above it, 100 and 85, so it is rank 3. Team 1 scored 70, team 2 scored 85, and so on, so the line is `3 2 3 1 2`.

## Understand The Problem

Let's not jump to code. Ranking has several meanings in daily life, so let's fix the one we need.

The rank is **1 + the number of different scores that are larger**. Note the word **different**. With the scores 90, 90 and 80:

- The 2 teams with 90 have no larger score above them. Rank 1 each.
- The team with 80 has 1 different larger score, 90. Rank 2.

So the board reads 1, 1, 2. A cricket points table or a school merit list often does it differently: there, the 80 would be rank 3, because 2 **teams** are ahead of it. That is called a competition rank, and it skips numbers after a tie. Our board never skips: this is called a **dense** rank.

Now the details that decide the output:

- **The highest score is rank 1.** Higher is better.
- **Equal scores share a rank.**
- **The next lower score gets the very next number.** No gaps in the rank numbers.
- **The output is in seating order:** the rank of team 1 first, then team 2, and so on. Not the order of the board.

The shape of the solution, before we know it:

```
read scores -> find each score's place among the different scores, from the top -> print the ranks in seating order
```

### Questions about the input

- How many teams? **From 1 to 2 · 10^5.**
- How big is a score? **From 0 to 10^9.** Too big for a count array with 1 box per score.
- Can scores repeat? **Yes,** and repeats are exactly what makes dense ranks different from 1, 2, 3, ..., n.
- Is the input sorted? **No.** It is in seating order.

### Questions about the output

- How many numbers? **Exactly `n`,** 1 per team.
- What is the largest possible rank? **The number of different scores,** at most `n`. If all scores differ, the ranks are a reshuffle of 1 to `n`.
- Is the answer unique? **Yes.** Each team's rank depends only on the scores.

> **Note:** Whenever an answer is "for each element, in input order", and the natural method sorts, plan from the start how each sorted value will find its way back to its original position. That plan is the index you carry along.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** scores `70 85 70 100 85` → `3 2 3 1 2`.

**Why this example?** It has 2 ties, 3 different scores, and the highest score sits in the middle of the row. If your ranks come out in board order, you get `1 2 2 3 3`, which is clearly not the answer.

**Example 2:** scores `50 50 50 50` → `1 1 1 1`.

**Why this example?** Everyone ties. No different score is larger, so everyone is rank 1. A program that gives each team its row number on the sorted board would print `1 2 3 4`.

**Example 3:** scores `0 1000000000 7 7 999999999 0` → `4 1 3 3 2 4`.

**Why this example?** The extremes of the range are both present, and there are 2 ties. Most importantly, it separates dense rank from competition rank. The teams with 0 have 4 teams with larger scores, so the competition rank is 5. But only 3 **different** scores are larger (10^9, 999999999 and 7), so the dense rank is 4.

Let's do Example 1 by hand. A person would first write the scores from high to low:

```
100  85  85  70  70
```

Then walk this list from the start with a rank counter. The first score, 100, is rank 1. The next, 85, is a new score, so the rank goes up to 2. The next 85 is the same score, so it stays 2. Then 70 is new: rank 3. The last 70 stays 3. So 100 → 1, 85 → 2, 70 → 3.

Now go back to the row and look up each team: team 1 has 70 → 3, team 2 has 85 → 2, team 3 has 70 → 3, team 4 has 100 → 1, team 5 has 85 → 2. That gives `3 2 3 1 2`.

Notice what we did in the last step: we went back to the row and **looked up** each team's score. After sorting, the list `100 85 85 70 70` alone does not tell us that the 100 belongs to team 4. We had to remember it somehow.

Observations:

- **In sorted order (high to low), the rank only changes when the score changes,** and then by exactly 1. That is the whole dense-rank rule.
- **Sorting moves the scores away from their teams.** We need each score to carry its team's position.
- **Equal scores get equal ranks no matter which team they belong to,** so the order among equal scores in the sort does not matter.
- **The answer depends only on the set of different scores,** not on how many teams share a score.

### Brute force

The definition itself is an algorithm. For every team, count the different scores that are larger:

```
D = the different scores (a set)
for each team i:
    c = 0
    for each d in D:
        if d > s[i]: c = c + 1
    print c + 1
```

It is clearly correct; it is the definition. How slow is it? For each of the `n` teams it looks at all `d` different scores. When all scores differ, `d = n`, so it is `n · n` checks. For `n = 2 · 10^5` that is **4 · 10^10 checks**, about 40 seconds even in C++, against a 1-second limit. On small tests it is a fine checker, and it is our `brute.py`.

The waste is clear: for every team we look at all the scores again, although the answer is just "how far from the top is my score among the different scores". Sorting puts every score at its place once, for all teams together.

### Optimal

Sort, but sort **pairs**: (score, position). The position goes with the score through the sort, so afterwards each score still knows its team.

1. Make the pairs `(s[i], i)` for `i = 0, 1, ..., n - 1`.
2. Sort them by score, **highest first**.
3. Walk the sorted pairs with `rank = 0` and `prev = -1` (no real score is -1, because scores are at least 0). For each pair `(score, i)`: if `score ≠ prev`, do `rank += 1` and `prev = score`. Then set `ans[i] = rank`.
4. Print `ans[0], ans[1], ..., ans[n - 1]`.

Let's walk Example 3 with it, from index 0. The pairs are:

```
(0, 0) (1000000000, 1) (7, 2) (7, 3) (999999999, 4) (0, 5)
```

Sorted by score, highest first:

```
(1000000000, 1) (999999999, 4) (7, 2) (7, 3) (0, 0) (0, 5)
```

- `(1000000000, 1)`: new score, `rank = 1`, `ans[1] = 1`.
- `(999999999, 4)`: new score, `rank = 2`, `ans[4] = 2`.
- `(7, 2)`: new score, `rank = 3`, `ans[2] = 3`.
- `(7, 3)`: same as `prev`, `rank` stays 3, `ans[3] = 3`.
- `(0, 0)`: new score, `rank = 4`, `ans[0] = 4`.
- `(0, 5)`: same, `ans[5] = 4`.

`ans` is `4 1 3 3 2 4`. Correct. Check also that the largest rank, 4, equals the number of different scores, 4. That is a good self-check: **the last rank is the count of different scores**.

**Why is it correct?** In the sorted list, the scores go down from left to right. When we reach a pair with score `x` for the first time, every different score larger than `x` has appeared before it, and each one raised `rank` exactly once, when it first appeared. So at that moment `rank` is 1 + (number of different scores larger than `x`), which is the dense rank of `x`. Later pairs with the same `x` do not change `rank`, so they get the same value. And `ans[i]` puts that value at the team's own position, so printing `ans` in index order gives the seating order.

Now the tempting wrong turns.

The first is the familiar sports-table rank: `ans = position on the board + 1`, and equal scores copy the rank of the team just above. On Example 1 the board is `100 85 85 70 70`, so this gives 100 → 1, 85 → 2, 70 → 4. The output is `4 2 4 1 2`. **But this gives the wrong answer!** The board wants 70 → 3, because only 2 **different** scores are above it. The lesson: read the definition of rank in the statement; "1 + the number of different larger scores" means the rank counter moves only when the score changes, by 1.

The second wrong turn is the direction. Many languages sort from small to large by default. If you walk that order from the start, the **lowest** score gets rank 1. On Example 1 you get `1 2 1 3 2`. Either sort with "larger first", or walk the ascending array from the end. Our Java solution does the second.

The third wrong turn is to sort the bare scores. You get the correct ranks, but in board order: `1 2 2 3 3` on Example 1. The teams are lost. This is the reason for the pairs.

> **Note:** "Sort, then answer for each original position" is a pattern you will meet again and again: k smallest positions, the order of arrival, matching two lists. The tool is always the same: sort `(value, index)` pairs, then use the index to write the answer back.

There is a second correct way, worth knowing because it needs no pairs at all. Copy the scores, sort the copy from high to low and remove the repeats. Now the different scores stand in a list `u`, and the dense rank of a score `x` is simply its 1-based place in `u`. For each team, find `s[i]` in `u` with a binary search, or with a hash map built from `u` that maps each score to its place. On Example 1, `u = 100 85 70`, so 70 is at place 3 and 85 at place 2. This is also O(n log n). It is a little more code than the walk, but it shows the meaning of a dense rank very clearly: **the place of the score in the list of different scores**. Both methods give the same answer on every test.

**C++: `vector<pair<int, int>>` with (score, position), sorted with a comparison that puts larger scores first.**

```cpp
vector<pair<int, int>> p(n);
for (int i = 0; i < n; i++) p[i] = {s[i], i};
sort(p.begin(), p.end(), [](const pair<int, int>& x, const pair<int, int>& y) {
    return x.first > y.first;
});
vector<int> ans(n);
int rank = 0, prev = -1;
for (auto& [score, i] : p) {
    if (score != prev) {
        rank++;
        prev = score;
    }
    ans[i] = rank;
}
```

Since equal scores get equal ranks, it does not matter that `sort` may put equal scores in any order.

**Java: pack (score, position) into 1 `long` and sort a `long[]`.**

```java
long[] key = new long[n];
for (int i = 0; i < n; i++) key[i] = (long) s[i] * n + i;
Arrays.sort(key);
int[] ans = new int[n];
int rank = 0, prev = -1;
for (int t = n - 1; t >= 0; t--) {
    int score = (int) (key[t] / n), i = (int) (key[t] % n);
    if (score != prev) {
        rank++;
        prev = score;
    }
    ans[i] = rank;
}
```

Why the packing? `score * n + i` is larger for a larger score, whatever the position, because `i < n`. So sorting the keys sorts by score. And `key / n` gives the score back, `key % n` gives the position. The product can reach `10^9 · 2 · 10^5 = 2 · 10^14`, so it must be a `long`: the `(long)` cast is needed **before** the multiplication, or the multiplication overflows as `int`. The usual alternative, an `Integer[]` of positions sorted with a comparator, is correct too, but every element is an object, and sorting 2 · 10^5 boxed objects is several times slower than sorting a `long[]`.

## Writing The Solution

Sanity checks before the code:

- Do you sort pairs (score, position), not bare scores?
- Is the highest score handled first, either by the comparison or by walking from the end?
- Does `rank` go up only when the score changes, and by exactly 1?
- Is `prev` started at a value that no score can have?
- Is the answer written at `ans[position]` and printed in index order?
- In Java, is the packed key computed in `long` before multiplying?

[[code-tabs]]

All 5 programs sort with the position attached, walk the sorted order once and store each rank at its team's position. C uses a `struct` with `qsort`, JavaScript and Python sort the array of positions by score, C++ sorts pairs, and Java sorts packed `long` keys.

## Testing / Reflection

Let's run the code on Example 1 and watch the ranks fill in at the teams' positions.

[[visual:dense-rank-dry-run]]

The sorted order of positions is team 4, then teams 2 and 5, then teams 1 and 3. The rank moves only 3 times, once per different score, and every team's rank lands at its own place in `ans`.

**Time complexity:** O(n log n) for the sort, plus O(n) for the walk and the printing. For `n = 2 · 10^5` that is about 3.6 · 10^6 comparisons, against 4 · 10^10 checks for the brute force.

**Space complexity:** O(n) for the pairs and the answer array.

Interesting observations:

- **The rank counter is a "new value" counter.** It counts how many different scores you have seen from the top.
- **The position travels with the value.** A pair in C++, a packed `long` in Java, an index array in Python.
- **The order among equal scores never matters here,** so a stable sort is not needed.
- **The last rank equals the number of different scores.** A free self-check.
- **Packing two numbers into one `long` is a fast way to sort pairs in Java,** as long as you cast before multiplying.

How we tested it:

- The definition itself, counting larger different scores, checked every small test.
- Inputs with many ties catch the sports-table rank, which skips numbers.
- Increasing and decreasing inputs catch ranks given from the lowest score.
- Every test has scores out of board order, so printing in sorted order fails at once.
- Scores of 0 and 10^9, and 7 · 10^4 different scores near 10^9, check the extremes and the Java packing.
- Inputs of 2 · 10^5 teams check the speed of the sort and the output size.

Common mistakes:

- Skipping rank numbers after a tie.
- Giving rank 1 to the lowest score.
- Sorting the scores alone and losing the teams.
- Overflowing `score * n` in `int` in Java.
- Sorting an `Integer[]` with a comparator for 2 · 10^5 values and losing time.

Related problems in this chapter: `exam-marks-counting-sort` (sorting when the values themselves are small), `gaps-in-ticket-series` (after sorting, walk the neighbours), and `k-lightest-parcels-positions` (the same (value, index) sort, used to report positions).

Interview follow-ups:

- **What if you want the competition rank instead (1, 1, 3)?** In the walk, when the score changes, set `rank` to the 1-based position in the sorted list instead of adding 1.
- **What if there are many queries "what is the rank of score x?"** Keep the sorted list of different scores and binary search for the first score not larger than `x`; the number of scores before it, plus 1, is the rank.
- **What if lower is better, like a race time?** Sort with the smallest first; the rest is the same.
- **What if scores arrive one at a time and the board must be updated after each?** You need a structure that counts different values above a score quickly, such as a balanced tree or a Fenwick tree over compressed scores. That comes later in the course.
- **What if the scores are small, say 0 to 100?** Use a count array: mark which scores appear, then walk the boxes from 100 down to give each present score its rank. That is O(n + range) with no sort.

**Revision card:** sort `(score, index)` pairs, highest first; `rank` starts at 0; when the score changes, `rank += 1`; `ans[index] = rank`; print `ans` in input order; O(n log n); Java: `(long) s[i] * n + i`.

**When you sort to answer "for each element", carry the index through the sort: the sorted order gives the answer, and the index tells you where to write it.**
