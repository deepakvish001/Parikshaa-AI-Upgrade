## Problem

**We get the stop positions of the robots and a target `t`. We must return the position closest to `t`, the smaller one on a tie, inside a function `nearestToTarget(a, t)`.**

```text
Input                Output
6 50                 41
38 75 59 62 41 90
```

The gaps to `50` are `12`, `25`, `9`, `12`, `9` and `40`. Both `59` and `41` have the smallest gap, `9`, and `41` is the smaller position.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the tie rule and the size of the gap each change one line of the code.

Let's break the statement into its **key parts**:

- We get `n`, the target `t`, and `n` **positions**.
- The **gap** of a position is `|a[i] - t|`. Smaller gap is better.
- On an **equal gap**, the **smaller value** wins. It does not matter which one came first. This is important.
- We **return a value** from the array, not its gap and not its index.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long nearestToTarget(const vector<long long>& a, long long t) {
    long long best = a[0];
    // walk the rest, keep the value with the smallest gap
    return best;
}
```

We don't know the loop yet. But we know it is a "best so far" walk, like the max pattern, with a special rule to compare two candidates.

### Questions about the list

- Can it be empty? **No**. There is at least 1 robot, so `a[0]` is a fine start.
- How long? **Up to 10^5 positions.**
- Can positions repeat? **Yes**. Two robots at the same winning spot give the same answer, so repeats are harmless.

### Questions about the values and the target

- Can they be negative? **Yes**, both.
- How big? **From -2·10^9 to 2·10^9.** Each fits in an `int`.
- How big can a gap be? **Up to 4·10^9.** That does **not** fit in an `int`.
- Can the target be one of the positions? **Yes**. Then the gap is `0` and that position wins.

> **Note:** Every time you subtract two values, ask how big the result can be. Two `int` values can have an `int`-breaking difference, and the bug shows only on far-apart values.

### Questions about the output

- Is there always an answer? **Yes**, at least one robot.
- Can a tie have two **different** values? **Yes**: `t - d` and `t + d`. The rule picks `t - d`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
t = 50:  38 75 59 62 41 90   ->  41
```

**Why this example?** It has a tie (`59` and `41`, both `9` away), and the **bigger** one of the tie comes first. A code that keeps the first one seen would print `59`.

```text
t = -2000000000:  2000000000 -1 0   ->  -1
```

**Why this example?** The first gap is `4000000000`. If we keep gaps in an `int`, that number wraps around to something small, and the farthest robot looks like the winner.

```text
t = 7:  7                    ->  7
```

**Why this example?** One robot, standing right on the mark. The loop does not run, and the start value is the answer.

We will use the first example for our hand run. Six values with one tie: enough for every rule, small enough for our head.

Some observations:

- This is the max pattern from the lesson, but "better" means **smaller gap, then smaller value**.
- We need to know the gap of the current best at every step, so we keep **two variables**: `best` and `bestGap`.
- Both rules fit in one test: `gap < bestGap` **or** (`gap == bestGap` **and** `a[i] < best`).

### Brute force

The most direct idea: work out every gap first, find the smallest gap, then take the smallest value that has it.

```python
gaps = [abs(x - t) for x in stops]
smallest_gap = min(gaps)
print(min(stops[i] for i in range(n) if gaps[i] == smallest_gap))
```

This is correct. It walks the data three times and stores every gap. It is a good way to check our answer, but we can do it in one walk.

### Optimal

We start with `best = a[0]` and `bestGap = |a[0] - t|`. For each `i` from `1`, we work out `gap = |a[i] - t|` and replace the best when the new value is better by our rule.

```python
def nearest_to_target(a, t):
    best = a[0]
    best_gap = a[0] - t
    if best_gap < 0:
        best_gap = -best_gap
    for i in range(1, len(a)):
        gap = a[i] - t
        if gap < 0:
            gap = -gap
        if gap < best_gap or (gap == best_gap and a[i] < best):
            best = a[i]
            best_gap = gap
    return best
```

In C++ and Java, `t`, the array, `gap` and `bestGap` are 64-bit. Let's run it by hand with `t = 50` on `38 75 59 62 41 90`, starting from index 0:

- `i = 0`: `best = 38`, `bestGap = 12`.
- `i = 1`: `75`, gap `25`. `25 < 12`? No. Same gap? No.
- `i = 2`: `59`, gap `9`. `9 < 12`. Yes: `best = 59`, `bestGap = 9`.
- `i = 3`: `62`, gap `12`. Not smaller, not equal.
- `i = 4`: `41`, gap `9`. Not smaller, but equal, and `41 < 59`. Yes: `best = 41`, `bestGap = 9`.
- `i = 5`: `90`, gap `40`. No.

The answer is `41`, the same as the expected output.

A wrong turn worth seeing: the plain max pattern only checks `gap < bestGap`. On our example it stops at `59`, because `41` only ties. That keeps the **first** value of a tie, and the rule wants the **smaller** one. Another slip is an `int` gap: on the second example, `2000000000 - (-2000000000)` wraps around to `-294967296`, its size `294967296` looks smaller than the real gaps, and the code prints `2000000000`, the farthest robot. **Lesson: when "better" has two parts, write both parts into the test. And give every difference room for twice the value.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `best` and `bestGap` start from box 0, and the loop from `i = 1`? Yes.
- Is a negative gap turned into its size? Yes, for box 0 too.
- Does the test have both parts, the smaller gap and the tie rule? Yes.
- Do `best` and `bestGap` change **together**? Yes, always in the same `if`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each gap, and when a value takes over as the best.

[[visual:nearest-to-target-dry-run]]

### What is the time complexity?

One walk, a subtraction and up to three comparisons per box, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: `best`, `bestGap` and `gap`. The brute force stored all `n` gaps.

### Interesting observations

- "Nearest" is the min pattern on gaps. The value we return is not the thing we compare.
- A two-part rule (gap first, value second) fits in one `if` with `||` and `&&`.
- If `best` and `bestGap` ever get out of step, every later comparison is wrong. Change them on the same lines.

### Common mistakes

- Keeping the first value of a tie instead of the smaller one.
- Working out the gap in `int`.
- Forgetting the size for box 0, so `bestGap` starts negative and nothing ever beats it.

### Edge cases our tests check

One robot, a robot exactly on the mark, ties with the bigger value first, many copies of the winning value, a target past every position, a target before every position, gaps of `4000000000`, and long lists of `70000` robots.

### Interview follow-ups

- "Return the index of the winner instead." Keep `bestIndex` with `best`; decide what a tie means for indexes.
- "Return the two nearest values." Keep a best and a second best, the way the lesson does for the largest two.

**Reflection links a new idea to an old one: nearest-to-target is the min pattern on gaps, and its tie rule is just one more condition in the same `if`.**
