## Problem

**Each hill station gives `n` hourly temperatures, and they can be negative. For each station, print the swing: the highest reading minus the lowest reading. Use `maxOfTwo` and `minOfTwo` in a loop, and a `solve()` function for one station.**

```text
Input              Output
2                  6
4                  0
-3 -7 -1 -5
1
12
```

Station 1: the highest is `-1`, the lowest is `-7`, so the swing is `-1 - (-7) = 6`. Station 2 has one reading, so the swing is `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can all the values be negative?" and "Can there be only one value?" are the two questions that decide how a running maximum starts.

Let's break the statement into its **key parts**:

- We get `t` **stations**. Each station has a line with `n`, then a line with `n` readings.
- For each station we print **one number: highest minus lowest**.
- We read the readings **one by one**. We never need all of them at the same time, so we need no list.
- The problem asks for **three functions**: `maxOfTwo`, `minOfTwo` and `solve`. The two small ones are tools; `solve` uses them in a loop.

Before any logic, let's write the shape of the code:

```cpp
int maxOfTwo(int x, int y) {
    // return the bigger of x and y
}

int minOfTwo(int x, int y) {
    // return the smaller of x and y
}

void solve() {
    // read n, then n readings; keep hi and lo; print hi - lo
}
```

We don't know every line yet. But we know what each function takes, what it gives back, and that `solve` calls the two small ones once per reading.

### Questions about the readings

- Can a reading be negative? **Yes**, down to -50.
- Can all readings of a station be negative? **Yes**.
- Can all readings be positive? **Yes**, up to 50.
- Can `n` be 1? **Yes**, and then the swing is 0.
- Can the same reading appear twice? **Yes**. It does not change the answer.

> **Note:** Each of these one-word answers kills one wrong idea. "All negative" kills "start hi at 0". "All positive" kills "start lo at 0". "`n` can be 1" kills "print the reading itself".

### Questions about the output

- One line per station, in the order of the input.
- The swing is never negative, because the highest is never below the lowest. The biggest swing is `50 - (-50) = 100`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 9 2 9 6   ->  7
```

**Why this example?** It is a simple random day. The highest, 9, appears twice, and the lowest, 2, is in the middle. The answer is `9 - 2 = 7`.

```text
-3 -7 -1 -5 ->  6
```

**Why this example?** Every reading is negative. If our highest starts at 0, it never changes, and we get `0 - (-7) = 7` instead of 6.

```text
12          ->  0
```

**Why this example?** It has only one reading. The highest and the lowest are both 12, so the swing is 0, not 12.

We will use the second and third examples for our hand run, because they hold the two traps.

Some observations:

- We must look at **every** reading, because the highest or the lowest can be anywhere.
- The highest of many numbers can be found two at a time: keep the best so far and compare it with the next number.
- The first reading is a **real** reading, so it is always a safe starting value for both `hi` and `lo`.

### Brute force

The most direct idea: keep all the readings, try every pair, and keep the biggest difference.

```python
best = 0
for i in range(n):
    for j in range(n):
        best = max(best, temps[i] - temps[j])
```

This is correct, because the biggest difference is exactly highest minus lowest. But it needs a list of all readings, which we have not learnt yet, and it does `n × n` subtractions. With `n = 1000` that is a million steps per station, when a single pass is enough.

### Optimal

**The key insight: we do not need all the readings at once. We only need the highest so far and the lowest so far.**

Each new reading `x` can only change these two values, and `maxOfTwo` and `minOfTwo` tell us how:

```python
def solve(tokens, out):
    n = int(next(tokens))
    first = int(next(tokens))
    hi = first
    lo = first
    for _ in range(n - 1):
        x = int(next(tokens))
        hi = max_of_two(hi, x)
        lo = min_of_two(lo, x)
    out.append(str(hi - lo))
```

Let's run it by hand on `-3 -7 -1 -5`, starting from the first reading:

- First reading `-3`: `hi = -3`, `lo = -3`.
- Reading `-7`: `hi = maxOfTwo(-3, -7) = -3`, `lo = minOfTwo(-3, -7) = -7`.
- Reading `-1`: `hi = maxOfTwo(-3, -1) = -1`, `lo = minOfTwo(-7, -1) = -7`.
- Reading `-5`: `hi` stays `-1`, `lo` stays `-7`.
- Swing: `-1 - (-7) = 6`.

And on `12`: `hi = 12`, `lo = 12`, the loop runs `n - 1 = 0` times, and the swing is `12 - 12 = 0`. The case `n = 1` needs no special `if`.

> **Note:** Be careful with the minus sign. `hi - lo` with `lo = -7` is `hi + 7`. Write the brackets when you check by hand: `-1 - (-7)`.

A wrong turn worth seeing: a common first try writes `hi = 0` and `lo = 0` before the loop, "because a total starts at 0". Try `-3 -7 -1 -5`: `hi` never goes above 0, so it stays 0 and the swing comes out as 7. Try `12 3 8 20`: `lo` never goes below 0, so the swing is 20 instead of 17. **Lesson: a running maximum or minimum must start from a real value, never from a guess like 0.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `hi` and `lo` both start at the **first reading**? Yes.
- Does the loop read exactly `n - 1` more readings? Yes, so the next station starts at the right place.
- Is `minOfTwo` really using `<`, not a copy of `maxOfTwo` with `>`? Yes.
- Do we print one line per station? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: how `hi` and `lo` change with each reading, and what is printed.

[[visual:temperature-swing-dry-run]]

### What is the time complexity?

Each reading costs two function calls, so a station is `O(n)`, and the time complexity is `O(total readings)` overall, at most 2·10^5 here. The brute force is `O(n^2)` per station.

### What is the space complexity?

`O(1)` extra: only `hi`, `lo`, `x` and `n`. We never store the readings.

### Interesting observations

- `maxOfTwo` from the earlier problem `top-of-three-scores` is reused here without any change. Small tools pay off.
- "Highest so far" is the same idea as "biggest of three", just called once per reading in a loop.
- Starting from the first value solved two traps at once: all negative and all positive.

### Common mistakes

- Starting `hi` at 0. Fails when every reading is negative.
- Starting `lo` at 0. Fails when every reading is positive.
- Printing the reading when `n = 1`. The swing is 0.
- Reading `n` readings inside the loop after already reading the first one, which reads one value too many.

### Edge cases our tests check

All negative, all positive, a single reading, all readings equal, the highest at the start and at the end, the full range from -50 to 50, and 200 stations with 1,000 readings each.

### Interview follow-ups

- "Can you also print the hour of the highest reading?" Keep its position next to `hi`, and decide what to do on a tie.
- "Can you find the biggest rise from an earlier hour to a later hour?" Keep the lowest so far, and compare each new reading with it.

**Reflection links a new idea to an old one: a running highest and lowest is just `maxOfTwo` and `minOfTwo` called again and again, starting from a real value.**
