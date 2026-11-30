## Problem

**We get the positions of a part on a test rig, one reading per second. We must return the biggest jump between two neighbouring readings, up or down, inside a function `biggestJump(a)`.**

```text
Input                       Output
6                           1480
120 -340 -300 500 480 -1000
```

The jumps are `460`, `40`, `800`, `20` and `1480`. The last one, from `480` down to `-1000`, is the biggest.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. One answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n` and then `n` **readings**, in time order.
- A jump is between **neighbours**: box `i - 1` and box `i`. With `n` readings there are `n - 1` jumps.
- A jump is a **size**: `|a[i] - a[i - 1]|`. Going down counts as much as going up. This is important.
- We **return the biggest** jump. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long biggestJump(const vector<long long>& a) {
    long long best = 0;
    // look at every pair of neighbours and keep the biggest jump
    return best;
}
```

We don't know the loop yet. But we know what goes in, what comes out, and that the answer needs a 64-bit type. Let's see why.

### Questions about the readings

- Can there be only one reading? **No**. There are at least 2, so there is at least one jump.
- How many readings? **Up to 10^5.**
- Can two neighbours be equal? **Yes**. That jump is `0`.

### Questions about the values

- Can a reading be negative? **Yes**. Below the mark.
- How big is a reading? **From -2·10^9 to 2·10^9.** Each one fits in an `int`, whose limit is `2147483647`.
- How big can a jump be? **Up to 4·10^9.** From `-2000000000` to `2000000000` is `4000000000`. That does **not** fit in an `int`.

> **Note:** "The values fit, so the answer fits" is a trap. A difference of two `int` values can be twice as big as either one. Ask about the size of what you **compute**, not only of what you read.

### Questions about the output

- Smallest answer? **0**, when all readings are equal.
- Is there always an answer? **Yes**, because there is always at least one jump.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
120 -340 -300 500 480 -1000   ->  1480
```

**Why this example?** It has jumps up and jumps down, negative and positive readings, and the biggest jump is a **drop** at the very end.

```text
-2000000000 2000000000 0      ->  4000000000
```

**Why this example?** It uses the two extreme readings. The answer is bigger than any `int` can hold, so this example checks our data type.

```text
9 9                           ->  0
```

**Why this example?** The smallest input: two equal readings and one jump of size `0`.

We will use the first example for our hand run. It has five jumps, enough to see the pattern and small enough to keep in our head.

Some observations:

- This is the **max pattern** from the lesson, but on the jumps, not on the readings. We never store the jumps; we make each one when we need it.
- The loop starts at `i = 1`, because box 0 has no neighbour before it.
- A jump is never negative. So `best = 0` is a safe start here: any real jump is `>= 0`. (For the max of the readings themselves, `0` would be a wrong start, because readings can be negative.)

### Brute force

The most direct idea: write every jump into a list, then take the biggest.

```python
jumps = []
for i in range(1, n):
    jumps.append(abs(pos[i] - pos[i - 1]))
print(max(jumps))
```

This is correct. In Python numbers never overflow, so it even gets the size right. But it keeps `n - 1` jumps in memory only to pick one.

### Optimal

We walk once and keep only `best`. For each `i` from `1` to `n - 1`, we make `d = a[i] - a[i - 1]`, flip its sign if it is negative, and keep it if it beats `best`.

```python
def biggest_jump(a):
    best = 0
    for i in range(1, len(a)):
        d = a[i] - a[i - 1]
        if d < 0:
            d = -d
        if d > best:
            best = d
    return best
```

In C++ and Java, `d` and `best` are `long long` and `long`, and the array is 64-bit too, so `a[i] - a[i - 1]` is worked out in 64 bits. Let's run it by hand on `120 -340 -300 500 480 -1000`, starting from index 0:

- `i = 0`: no neighbour before it. `best = 0`.
- `i = 1`: `d = -340 - 120 = -460`, flipped to `460`. `460 > 0`, so `best = 460`.
- `i = 2`: `d = -300 - (-340) = 40`. `40 > 460`? No.
- `i = 3`: `d = 500 - (-300) = 800`. `800 > 460`, so `best = 800`.
- `i = 4`: `d = 480 - 500 = -20`, flipped to `20`. No.
- `i = 5`: `d = -1000 - 480 = -1480`, flipped to `1480`. `1480 > 800`, so `best = 1480`.

The answer is `1480`, the same as the expected output.

A wrong turn worth seeing: if we forget the sign flip, every drop gives a negative `d`, and a negative `d` never beats `best`. On our example only the rises `40` and `800` are seen, so we print `800`. Another slip is keeping `d` in an `int`. On `-2000000000 2000000000 0` the first jump wraps around to `-294967296`, its size becomes `294967296`, and the code prints `2000000000` from the second jump. **Lesson: a jump has a size and a direction; the question asks for the size. And a difference needs room for twice the value.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop start at `i = 1`, so `a[i - 1]` always exists? Yes.
- Is a negative `d` turned into its size? Yes.
- Are the array, `d` and `best` all 64-bit in C++ and Java? Yes.
- With all readings equal, does it return `0`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each jump, and when it becomes the new best.

[[visual:biggest-jump-dry-run]]

### What is the time complexity?

One loop with `n - 1` steps, each a subtraction and two comparisons, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: `best` and `d`. The brute force used `O(n)` for its list of jumps.

### Interesting observations

- The max pattern works on **anything we can make from the array**, not only on the boxes themselves. Here we made a jump from two boxes.
- Starting `best` at `0` is safe only because every jump is `>= 0`. Always ask what the smallest possible value is.
- The overflow happens in the **subtraction**, before we ever compare. A 64-bit `best` with a 32-bit `d` is still wrong.

### Common mistakes

- Forgetting the size, so only rises count.
- Doing the subtraction in `int`. In Java it wraps quietly; in C++ signed overflow is undefined behaviour.
- Starting the loop at `i = 0`, which reads `a[-1]`.

### Edge cases our tests check

Two readings, all readings equal, only rises, only drops, the biggest jump as a drop, jumps of exactly `2147483647` and `2147483648`, readings that swing between `-2000000000` and `2000000000`, and long runs of `100000` readings.

### Interview follow-ups

- "Return the index where the biggest jump happens." Keep `bestIndex` next to `best`, and update both together.
- "Find the biggest rise only." Drop the sign flip: then the wrong solution above becomes the right one.

**Reflection links a new idea to an old one: the biggest jump is the max pattern on made-up values, and every made-up value needs its own size check.**
