## Problem

**Read 2 floors `a` and `b`, each from −5 to 200. Print every floor from `a` to `b`, both included, in the order a lift going from `a` to `b` reaches them, on one line.**

```text
Input:  3 -2
Output: 3 2 1 0 -1 -2
```

This is a fence-post problem from the lesson, with a twist. The lift can go up or down, so one loop is not enough. Each direction needs its own start, its own condition and its own step, and both must stop exactly on floor `b`, not one floor before it.

## Understand The Problem

**Input.** 2 whole numbers `a` and `b`. The starter has already read them.

- Can the lift go down? **Yes,** when `a > b`. Then the floors are printed from big to small.
- Can `a` equal `b`? **Yes.** The lift does not move, and the output is just the number `a`.
- Can floors be negative? **Yes.** Floors −1 to −5 are basements, and floor 0 is the ground floor. Negative numbers are printed with a minus sign.
- Are both `a` and `b` printed? **Yes.** Nilesh writes the start floor and the end floor too.

**Output.** One line with `|a − b| + 1` numbers, separated by single spaces.

**Process.** Choose the direction. Start at `a`. Move 1 floor at a time towards `b`. Print each floor, and stop right after you print `b`.

> **Note:** From 4 to 9 there are 9 − 4 + 1 = 6 floors, not 5. From 3 down to −2 there are 3 − (−2) + 1 = 6 floors. The `+ 1` counts the start floor. This is the fence-post rule from the lesson.

## Coming Up With The Solution

Let us follow the test lift for a few trips.

**Example 1:** `3 -2` → `3 2 1 0 -1 -2`

Why this example? It is the first sample. The lift goes down and passes the ground floor into the basements. It checks the down loop and the minus signs.

**Example 2:** `4 9` → `4 5 6 7 8 9`

Why this example? It is the second sample, going up. A loop with `f < b` prints only 4 to 8. Five numbers look right at a quick glance, but floor 9 is missing.

**Example 3:** `7 7` → `7`

Why this example? It is the smallest trip. The loop runs exactly 1 round. A loop with `f < b` runs 0 rounds here and prints an empty line.

**Example 4:** `-5 200` → 206 numbers

Why this example? It is the longest trip. It checks that nothing is typed into the code for the sample, and that both ends of the tower are printed.

**Observations.**

- Going up, the floor changes by `+1`, and the lift must still move while `f <= b`.
- Going down, the floor changes by `-1`, and the lift must still move while `f >= b`.
- The case `a == b` fits the going-up loop: it runs once, for `f = a`, and stops.
- A space goes between numbers, so there is one space fewer than floors.

### Brute force

A more literal way does not think about direction in the loop condition. It walks past every floor of the tower and keeps the ones between `a` and `b`:

```text
READ a, b
IF a <= b:
    FOR f FROM -5 UP TO 200:
        IF a <= f AND f <= b: PRINT f
ELSE:
    FOR f FROM 200 DOWN TO -5:
        IF b <= f AND f <= a: PRINT f
```

It always looks at 206 floors, even for a trip of 1 floor. It is correct because the range test `a <= f AND f <= b` includes both ends. But it works only because the tower is small. It also still needs two loops for the two directions.

### Optimal

Loop only over the floors of the trip:

```text
READ a, b
IF a <= b:
    FOR f FROM a, WHILE f <= b, STEP +1:
        PRINT f (with a space before it if f != a)
ELSE:
    FOR f FROM a, WHILE f >= b, STEP -1:
        PRINT f (with a space before it if f != a)
```

Each loop runs exactly `|a − b| + 1` rounds. Each part matches the story: start at `a`, keep going while floor `b` is not passed, and move 1 floor in the direction of travel.

**A wrong turn: stopping one floor early.** Many beginners read "go to `b`" as "go while `f < b`". But the condition says when to **keep going**. With `f < b`, the round for `b` never runs. For `4 9` the output is `4 5 6 7 8`. For `7 7` the output is empty.

**Another wrong turn: only one loop.** A program with only `for (f = a; f <= b; f++)` passes every trip going up. For `3 -2` the check `3 <= -2` is false at the start, so the loop runs 0 rounds and the line is empty.

> **Note:** For any loop, ask the two questions from the lesson: what is the first value, and what is the last value? Here the first is always `a` and the last is always `b`, in both directions.

## Writing The Solution

Check these before you submit:

- Is there an `if` that picks the direction, with `a <= b` going up?
- Is the up condition `f <= b` and the down condition `f >= b`?
- Is the down step `f--`, not `f++`? With `f++` going down, `f` moves away from `b` and the loop does not stop.
- Is there a space between numbers, but not before the first one?
- Is the whole answer on one line?

[[code-tabs]]

The C++ and Python tabs build the line in a string and print it once. The C tab prints each number as it goes. Both give the same output.

## Testing / Reflection

Let us dry-run the code on the first sample, `3 -2`.

[[visual:lift-dry-run]]

| Round | f | f >= -2? | line after the round |
|---|---|---|---|
| 1 | 3 | yes | 3 |
| 2 | 2 | yes | 3 2 |
| 3 | 1 | yes | 3 2 1 |
| 4 | 0 | yes | 3 2 1 0 |
| 5 | -1 | yes | 3 2 1 0 -1 |
| 6 | -2 | yes | 3 2 1 0 -1 -2 |
| 7 | -3 | no: stop | – |

The loop stops when `f` is −3, one floor below `b`. Six floors are printed, which is 3 − (−2) + 1.

**What is the time complexity?** O(|a − b|): one round per floor of the trip, at most 206 rounds.

**What is the space complexity?** O(1) for the variables, plus the line itself.

**Interesting observations.**

- After the loop, `f` is always 1 step past `b`: `b + 1` going up, `b − 1` going down. The loop stops on the first value that breaks the condition.
- The number of floors printed is the same in both directions for the same pair: `3 -2` and `-2 3` both print 6 floors.
- The trips with 1 or 2 floors are the best tests. They show an off-by-one at once.

**Common mistakes.**

- Using `<` or `>`, so floor `b` is lost.
- Writing only the going-up loop.
- Using `f++` in the going-down loop, so the loop never ends.
- Putting each floor on its own line when the output asks for one line.
- Printing the numbers with no space between them, like `456789`.

> **Note:** When a test passes, do not stop there. Try the same trip in the other direction, and try `a == b`. Those two tests cover both loops and the smallest case.

**Related problems.** `trace-doubling-loop` asks you to trace a loop where `x` lands exactly on the limit. `loop-last-value` asks for the round count and the last value of a loop with a step bigger than 1.

**Interview follow-up.** How would you write it with a single loop? Set `step` to 1 or −1 first, print `a`, and then repeat `f = f + step` and print `f` while `f != b`. Trace `7 7` and `3 -2` on this version before you trust it.

**For an inclusive trip, pick the direction first, then make the loop condition include the last floor: `f <= b` going up and `f >= b` going down.**
