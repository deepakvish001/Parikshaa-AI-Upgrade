## Problem

**Each shot scores 1, 2 or 4 runs. For each `n`, count the orders of shots that add up to exactly `n`. Write it as a recursive function `ways(n)`.**

```text
Input    Output
3        6
4        1
0        143983
22
```

4 runs come in 6 orders: `1 1 1 1`, `1 1 2`, `1 2 1`, `2 1 1`, `2 2` and `4`. 0 runs come in 1 order: play no more balls. 22 runs come in 143983 orders.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most important question is "does the order matter?" The answer changes the whole problem.

Let's break the statement into its **key parts**:

- We get `t` targets; each target `n` is its own question.
- A shot is **1, 2 or 4** runs. Never 3, never 6, never 0.
- We count **orders**: `1 2` and `2 1` are two different answers to "how did the runs come?".
- The sum must be **exactly** `n`. Going past `n` does not count.
- For `n = 0` the answer is **1**, not 0.
- `ways` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long ways(int n) {
    // base cases: went past the target, or reached it exactly
    // recursive case: try each first shot, count the rest
}
```

We don't know every line yet. But we know it takes the runs still needed, returns a count, and calls itself on smaller targets.

### Questions about the input

- Can `n` be 0? **Yes**, and the answer is 1.
- How big is `n`? **Up to 22.**
- How many targets? **Up to 10.**

### Questions about the output

- Does the order matter? **Yes.**
- How big can the answer get? **143983** for `n = 22`. It fits in an `int`, but we use `long long` / `long` anyway, because counting answers grow fast and it costs nothing.
- Is there always an answer? **Yes**: `n` singles always work, so the answer is at least 1.

> **Note:** Why is `n` only up to 22? That is a strong hint from the problem setter. Small limits usually mean "an exponential idea is fine here". We will check this by counting the calls ourselves, not by trusting the hint.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  1                  ->  1 order
n = 2   ->  1 1,  2            ->  2 orders
n = 3   ->  1 1 1,  1 2,  2 1  ->  3 orders
```

**Why this example?** These are the smallest targets, small enough to list by hand. Notice that 3 is not a shot, but 3 runs still have 3 orders. And the 4 shot does not help yet: it goes past all three targets.

```text
n = 4   ->  1 1 1 1,  1 1 2,  1 2 1,  2 1 1,  2 2,  4   ->  6 orders
```

**Why this example?** It is the first target where the 4 shot counts. A solution that forgets the 4 gives 5 here, so this is the smallest test that catches that mistake.

```text
n = 0   ->  (no shots)   ->  1 order
```

**Why this example?** It is the edge case. "No shots" sounds like nothing, but it is one complete answer: the batter has already won. This example decides our base case.

Let's group the orders of 4 by their **first shot**:

```text
first shot 1:  1 1 1 1,  1 1 2,  1 2 1   ->  3 orders, and the rest makes 3 runs
first shot 2:  2 1 1,  2 2               ->  2 orders, and the rest makes 2 runs
first shot 4:  4                         ->  1 order,  and the rest makes 0 runs
```

Look at the counts on the right: 3, 2 and 1. They are exactly the answers for 3, 2 and 0. So 6 = 3 + 2 + 1 = (orders of 3) + (orders of 2) + (orders of 0).

Some observations:

- Every order has a first shot, and it is exactly one of 1, 2, 4. So the groups do not overlap and together they cover everything.
- After the first shot, the rest of the order is **any** order for the smaller target. Nothing about the first shot limits the rest.
- So the answer for `n` is a **sum of three smaller answers**. This is the shape of a recursion.

### Brute force

The most direct idea is to build every order and count. We do not even need recursion: keep a stack of unfinished orders.

```python
count = 0
stack = [()]
while stack:
    shots = stack.pop()
    runs = sum(shots)
    if runs == n:
        count += 1
        continue
    for shot in (1, 2, 4):
        if runs + shot <= n:
            stack.append(shots + (shot,))
```

Start from the empty order. Each time we take an unfinished order off the stack, we either count it (it reached `n`) or push its longer versions. Every order that reaches `n` is built exactly once, because each one is grown shot by shot along a single path.

It is correct, and for small `n` it is fine. But it stores whole orders (tuples of up to 22 numbers) and does a lot of copying. More importantly, it hides the structure we just found. Let's use that structure.

### Optimal

Let's use the **leap of faith**. We do not try to imagine the whole innings. We assume that `ways(m)` already returns the right count for every smaller `m`, and we only write how one call **combines** them.

- **Base case 1:** `n < 0`. The last shot went past the target. This order is impossible: return `0`.
- **Base case 2:** `n == 0`. The runs add up exactly. This is one finished order: return `1`.
- **Recursive case:** the first shot is 1, 2 or 4. Return `ways(n - 1) + ways(n - 2) + ways(n - 4)`.

```python
def ways(n):
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways(n - 1) + ways(n - 2) + ways(n - 4)
```

Why is the leap of faith safe? Every call is made with a **smaller** `n`, so the calls always move toward the base cases. A target of 4 calls 3, 2 and 0; those call smaller ones, and so on. No call can go on forever, because `n` drops by at least 1 each time and stops once it is 0 or below.

> **Note:** Two base cases, in this order. `n < 0` first catches every shot that jumps past the target, so we never need an `if (n >= 4)` check before the `n - 4` call. The call just happens, sees a negative `n`, and returns 0.

#### The recursion tree for n = 4

Now let's do the important part of this chapter: **draw every call**. Each line is one call; its children are the three calls it makes, in the order `n - 1`, `n - 2`, `n - 4`. The number after `=` is what the call returns.

```text
ways(4) = 6
├── ways(3) = 3
│   ├── ways(2) = 2
│   │   ├── ways(1) = 1
│   │   │   ├── ways(0) = 1
│   │   │   ├── ways(-1) = 0
│   │   │   └── ways(-3) = 0
│   │   ├── ways(0) = 1
│   │   └── ways(-2) = 0
│   ├── ways(1) = 1
│   │   ├── ways(0) = 1
│   │   ├── ways(-1) = 0
│   │   └── ways(-3) = 0
│   └── ways(-1) = 0
├── ways(2) = 2
│   ├── ways(1) = 1
│   │   ├── ways(0) = 1
│   │   ├── ways(-1) = 0
│   │   └── ways(-3) = 0
│   ├── ways(0) = 1
│   └── ways(-2) = 0
└── ways(0) = 1
```

Let's read this tree carefully, because it teaches three things.

First, **read it from the bottom up** and you see the leap of faith at work. `ways(1)` gets back 1, 0 and 0 and returns 1. `ways(2)` gets back 1, 1 and 0 and returns 2. `ways(3)` gets back 2, 1 and 0 and returns 3. `ways(4)` gets back 3, 2 and 1 and returns 6. No call ever looks deeper than its own children.

Second, **count the leaves that say `ways(0) = 1`**. There are 6 of them, and the answer is 6. That is no accident: the only place a 1 ever appears is the base case `n == 0`, and every other call only adds. Each `ways(0)` leaf is one finished order. Follow the path from the root to a leaf and you read that order: the leftmost leaf is 1, 1, 1, 1; the last leaf, straight down the right edge, is the single shot 4.

Third, **count all the calls**. There are 22 lines in the tree, so `ways(4)` makes 22 calls: 6 of them return 1, 9 return 0 (the negative ones), and 7 are inner calls that add.

#### The stack, frame by frame

The tree shows every call at once. The computer, though, walks it one path at a time, left to right. Let's list the stack for `ways(2)`, the second target of the first sample, the way the frames really come and go:

```text
ways(2)                       calls ways(1)
ways(2) ways(1)               calls ways(0)
ways(2) ways(1) ways(0)       base case, returns 1
ways(2) ways(1)               a = 1, calls ways(-1)
ways(2) ways(1) ways(-1)      base case, returns 0
ways(2) ways(1)               b = 0, calls ways(-3)
ways(2) ways(1) ways(-3)      base case, returns 0
ways(2) ways(1)               c = 0, returns 1 + 0 + 0 = 1
ways(2)                       a = 1, calls ways(0)
ways(2) ways(0)               base case, returns 1
ways(2)                       b = 1, calls ways(-2)
ways(2) ways(-2)              base case, returns 0
ways(2)                       c = 0, returns 1 + 1 + 0 = 2
```

Two things to notice. The stack is never more than 3 frames tall, although the tree has 7 calls. And `ways(2)` waits on the stack the whole time, holding its `a` and `b`, while its children do their work. That is how a frame "remembers" the partial sum: in its own local variables.

#### Counting the calls

Let `calls(n)` be the number of calls `ways(n)` makes, itself included. A call with `n ≤ 0` is a leaf: 1 call. Otherwise it is itself plus everything its three children make:

```text
calls(n) = 1                                                if n <= 0
calls(n) = 1 + calls(n - 1) + calls(n - 2) + calls(n - 4)   otherwise
```

It is the same shape as `ways` itself. Filling it in for a few values:

```text
n        0   1   2   3    4    5    6     8      12      16      20      22
ways(n)  1   1   2   3    6   10   18    55     520    4930   46754  143983
calls(n) 1   4   7  13   22   40   70   217    2065   19591  185806  572209
```

Look at how each row grows. When `n` goes up by 1, `ways(n)` is multiplied by about 1.75, and so is `calls(n)`. Every 4 steps of `n` is a factor of about 9 or 10. That is **exponential growth**, roughly `1.75^n`.

Why does it have to be exponential? Because of the second lesson from the tree: the answer is built only from 1s at the `ways(0)` leaves. To return 143983, the recursion must reach at least 143983 leaves. A recursion that only adds 1s can never make fewer calls than its answer. Here the calls are about 4 times the answer.

> **Note:** **Time = (number of calls) × (work per call).** Each call here does a constant amount of work (two comparisons and two additions), so the time is just the number of calls: `calls(22) = 572209` for the largest target, about 5.7 million calls for 10 such targets. Python makes millions of simple calls per second, so this fits in the time limit. At `n = 40` it would be over 14 billion calls per target, and no language would finish in time.

#### Where does all that work go?

Look at the tree again: `ways(2)` appears twice, and `ways(1)` three times. Each copy does all of its work again from scratch, because a call has no memory of earlier calls. For `n = 22`, `ways(1)` is computed tens of thousands of times. If we wrote down each answer the first time we found it, there would be only 23 different calls to make, and the time would be linear in `n`. That idea is the next stage of the course. Here, with `n ≤ 22`, the plain recursion is enough, and our goal is to see the tree clearly.

#### Wrong turns worth seeing

**Wrong turn 1: "zero runs means nothing to count".** It feels natural to write:

```python
def ways(n):
    if n <= 0:
        return 0
    return ways(n - 1) + ways(n - 2) + ways(n - 4)
```

But now no call ever returns 1. Every leaf gives 0, every inner call adds zeros, and every answer is 0. **Lesson: the base case is not a formality. In a counting recursion, the base case that returns 1 is where every single answer is born.**

**Wrong turn 2: forgetting the 4.** Writing only `ways(n - 1) + ways(n - 2)` passes every target up to 3, because the 4 shot cannot be used there anyway. At `n = 4` it gives 5 instead of 6: it misses the order `4`. **Lesson: test the first input where every branch of your recursion can matter.**

**Wrong turn 3: one base case for 0 and 1.** Someone notices that `ways(0) = 1` and `ways(1) = 1` and writes `if (n <= 1) return 1`. It is right for 0 and for 1, but it also returns 1 for every negative `n`. Then `ways(2) = ways(1) + ways(0) + ways(-2) = 1 + 1 + 1 = 3`. The call `ways(-2)` is the shot 4 from 2 runs, which goes past the target; it must count 0. **Lesson: a base case covers a range of inputs. Check every value in that range, including the ones you did not have in mind.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `n < 0` checked first and does it return **0**? Yes.
- Does `n == 0` return **1**, not 0? Yes: one finished order.
- Are all **three** calls there: `n - 1`, `n - 2` and `n - 4`? Yes.
- Is the depth safe? The deepest path is all singles, `ways(22)` down to `ways(0)`: at most 23 frames.
- Is the count stored in a 64-bit type? Yes, `long long` / `long`, although 143983 would fit in an `int`.

The Python, C++ and Java references keep the three calls in variables `a`, `b` and `c`, so the dry run below can show each one.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. For `n = 1` and then `n = 2`, see the frames go down to the base cases and the sums come back up. Notice that `ways(1)` is solved twice: once as its own target and once again inside `ways(2)`.

[[visual:runs-dry-run]]

### What is the time complexity?

The time complexity is the number of calls times the work per call. The work per call is `O(1)`, and the recursion tree has about `1.75^n` calls (572209 for `n = 22`). So the time is `O(1.75^n)` per target, and at most about 5.7 million calls for the whole input.

### What is the space complexity?

The stack holds one frame for each call on the current path from the root. The longest path uses only singles, from `ways(n)` down to `ways(0)`, so it is at most `n + 1` frames: `O(n)`, at most 23 frames. Notice the difference: the tree is huge, but at any moment only one path of it is on the stack.

### Interesting observations

- The answer equals the number of `ways(0)` leaves. Each leaf is one order, and the path to it spells that order.
- The number of calls grows like the answer, about 1.75 times per extra run. Small limits like `n ≤ 22` are often a sign that the tree is meant to be exponential.
- The same small calls appear again and again in the tree. That waste is exactly what the next stage removes.
- The two base cases do different jobs: `n < 0` throws away an order that went past the target, and `n == 0` accepts one that is exact. Mixing them up is behind two of our three wrong solutions.

### Common mistakes

- `ways(0) = 0`: every answer becomes 0.
- Forgetting the `n - 4` call: right up to 3, wrong from 4.
- `if (n <= 1) return 1`: negative `n` counts as an order.
- Checking `n - 4 >= 0` with an `if` and then forgetting the `n == 0` base case: the two checks must agree.

### Edge cases our tests check

`n = 0` alone and ten times, `n = 1` to `n = 4` where each wrong solution first fails, repeated targets, the largest target `n = 22` ten times (the most calls), and random targets from 0 to 22.

### Interview follow-ups

- "What if `n` is up to 1000?" The answer grows past 64 bits, so the interviewer will ask for it modulo some number. More importantly, the plain tree is far too big. Remember each `ways(m)` the first time you compute it (a small map from `m` to the answer). Then every `m` is computed once, and the time becomes `O(n)`. You will study this idea properly in the next stage.
- "What if the shots are 1, 2 and 3?" Change the three calls to `n - 1`, `n - 2`, `n - 3`. The structure does not change.
- "Print all the orders, not just the count." Pass the shots so far down the recursion and print them at the `n == 0` leaf. Now the work is at least the size of the output, so this only works for small `n`.
- "What if the order does not matter?" Then `1 2` and `2 1` are the same. A common fix is to make the shots in each order non-decreasing, so the recursion gets a second parameter: the smallest shot still allowed.

**Reflection links a new idea to an old one: in S2 the recursion was a single chain of calls; here each call makes three, the chain becomes a tree, and the time is the size of that tree. Draw the tree for a small `n` and the count of calls, the answer and the cost are all in front of you.**
