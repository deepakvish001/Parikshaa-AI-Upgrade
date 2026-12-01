## Problem

**For each season we get the rainfall of every day. We must print the length of the longest run of rainy days (rain above 0) and the 1-based day it starts on, the first run on a tie, or `0 0` when it never rains.**

```text
Input                Output
2                    3 5
8                    2 1
0 12 5 0 3 7 9 0
5
4 4 0 6 6
```

In season 1 the rainy runs are days 2 to 3 and days 5 to 7. The second one is longer: length 3, starting on day 5. In season 2 two runs have length 2, and the first one starts on day 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later. Polya's first step is to understand, so let's do that slowly.

> **Note:** This is a revision problem, so the statement does not name the tool. Picking the tool is part of the work. Read the words slowly and ask which pattern they point to.

Let's break the statement into its **key parts**:

- We get `t` **seasons**, each a list of `n` rainfall values.
- A day is **rainy** when its value is **above 0**. The amount does not matter after that: 1 mm and 500 mm are both rainy.
- A **streak** is rainy days **in a row**. One dry day breaks it.
- We print **two numbers**: the length of the longest streak and its **start day**, counted **from 1**.
- On a tie, the **first** streak wins. With no rain at all we print `0 0`.

We write the whole program ourselves, so let's write its shape first:

```cpp
int main() {
    // read t
    // for each season: read n and the n values
    //     walk the days once, keeping the current streak and the best streak
    //     print best length and best start
    return 0;
}
```

### Questions about the input

- Can a season be empty? **No**. `n` is at least 1.
- Can every day be dry? **Yes**. Then the answer is `0 0`.
- Can every day be rainy? **Yes**. Then the answer is `n 1`.
- How many days in all? **At most 2·10^5** over all seasons.

### Questions about the output

- The start day is **1-based**. Our arrays are 0-based, so day number = index + 1.
- One line per season, two numbers with one space.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0 12 5 0 3 7 9 0   ->  3 5
```

**Why this example?** It has two streaks of different lengths, and the longer one comes second. The start of the answer is not the start of the first rain.

```text
5 0 8 8 8 1   ->  4 3
```

**Why this example?** The longest streak runs to the **last day**. No dry day comes after it to "close" it.

```text
4 4 0 6 6   ->  2 1
```

**Why this example?** Two streaks tie. The first one must win.

Some observations:

- This is the "max with index" pattern from the arrays chapter, but the value we maximise is a **running count**, not an array element.
- We need **two pairs** of variables: the streak we are in now (`cur_len`, `cur_start`) and the best one so far (`best_len`, `best_start`).
- A new streak starts exactly when we meet a rainy day while `cur_len` is 0.
- One walk is enough, so the work is `O(n)`.

### Brute force

Try every start day. From each start, walk forward while it rains, and keep the longest:

```python
for s in range(n):
    length = 0
    while s + length < n and rain[s + length] > 0:
        length += 1
    if length > best_len:
        best_len, best_start = length, s + 1
```

This is correct, and the strict `>` keeps the first start on a tie. But on a season where it rains every day, each start walks to the end: about `n^2 / 2` steps, which is too slow for 10^5 days.

### Optimal

Walk the days once. On a rainy day: if `cur_len == 0`, set `cur_start = i + 1`; then `cur_len += 1`; then, **right away**, if `cur_len > best_len`, copy the current streak into the best. On a dry day: `cur_len = 0`.

Let's run it by hand on `0 12 5 0 3 7 9 0`, starting from index 0:

- Index 0: dry, `cur_len = 0`.
- Index 1: rain, a new streak, `cur_start = 2`, `cur_len = 1`. Better than 0, so best is `1, 2`.
- Index 2: rain, `cur_len = 2`. Best is `2, 2`.
- Index 3: dry, `cur_len = 0`.
- Index 4: rain, new streak, `cur_start = 5`, `cur_len = 1`. Not better than 2.
- Index 5: `cur_len = 2`. Equal, not better.
- Index 6: `cur_len = 3`. Better: best is `3, 5`.
- Index 7: dry. Print `3 5`.

A wrong turn worth seeing: many people compare with the best only when a dry day arrives, because "that is where a streak ends". On `5 0 8 8 8 1` the last streak never meets a dry day, so the code prints `1 1`. **Lesson: check the answer at the moment it can change, or remember the extra check after the loop.**

A second wrong turn: resetting `cur_len` on a dry day but setting `cur_start` only on the very first rain. The length is right, but on the first example the start stays at day 2. **Lesson: when a streak restarts, every variable of that streak restarts.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the best updated inside the rainy branch, so the last streak is checked? Yes.
- Is the comparison strict `>`, so the first streak wins a tie? Yes.
- Is the start day `i + 1`, not `i`? Yes.
- Does a season with no rain print `0 0`? Yes, the best never changes.
- Are `cur_*` and `best_*` made fresh for every season? Yes, they live inside the function.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every time the best streak grows, and each printed line.

[[visual:monsoon-rain-days-dry-run]]

### What is the time complexity?

One walk over the days with `O(1)` work per day, so the time complexity is `O(n)` per season and `O(2·10^5)` in all.

### What is the space complexity?

`O(n)` for the values of one season; the logic itself uses four variables.

### Interesting observations

- Updating the best inside the loop removes the "after the loop" special case completely.
- A streak is described by two numbers, so it needs two variables, and both must restart together.
- The amount of rain is never used, only whether it is above 0.

### Common mistakes

- Forgetting the streak that runs to the last day.
- Moving the length but not the start when a new streak begins.
- Using `>=`, which gives the last streak on a tie.
- Printing the 0-based index as the day.

### Edge cases our tests check

A season with no rain, a season where every day rains, a one-day season, the longest streak at the very end, two tied longest streaks far apart, very heavy rain values and many short seasons.

### Interview follow-ups

- "Print the longest dry streak too." The same walk with the condition flipped, or a second pair of variables.
- "Allow one dry day inside a streak." Now a streak remembers where its last dry day was: a small two-pointer idea from a later stage.

**Reflection links a new idea to an old one: this is max with index, where the value is a running count that restarts on a dry day.**
