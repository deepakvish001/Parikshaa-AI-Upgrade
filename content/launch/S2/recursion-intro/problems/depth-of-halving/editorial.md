## Problem

**For each `n` up to `10^18`, compute `f(n)` with recursion, where `f(1) = 0`, `f(n) = 1 + f(n / 2)` for even `n` and `f(n) = 1 + f(n − 1)` for odd `n > 1`. Print `f(n)` and the number of frames on the call stack at its deepest point.**

```text
Input    Output
2        4 5
7        0 1
1
```

`7 → 6 → 3 → 2 → 1` is 4 steps, and the stack holds 5 frames at the deepest point: one for each number on the path. For `1` there is no step, but the first call is still one frame.

Two things make this problem more than a warm-up. The input can be as large as `10^18`, so we must be sure the recursion is **shallow**, not `10^18` frames deep. And we must count **frames**, not steps, which is an off-by-one trap that looks harmless and is not.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. When an input can be `10^18`, the first question is always "how many steps will my code take?", because anything near `n` steps is impossible.

Let's break the statement into its **key parts**:

- We get `t` numbers `n`, and print **one line per number**.
- Each line has **two numbers**: `f(n)` and the **depth** of the recursion.
- `f(n)` counts **steps**: each `÷ 2` or `− 1` is one step.
- The depth counts **frames**: each call of `steps` that is on the stack at the same time is one frame.
- The rule has **no choice**: an even number must be halved, an odd one must lose 1.
- `n` can be **`10^18`**, which does not fit in a 32-bit `int`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int steps(long long n, int level) {
    // base case: n == 1, remember level as the deepest frame
    // even: one step, then n / 2 at level + 1
    // odd:  one step, then n - 1 at level + 1
}
```

We don't know every line yet. But we know it returns a count, carries its own frame number, and calls itself on the next number.

### Questions about the input

- Can `n` be 1? **Yes**. Then `f(1) = 0` and the depth is 1.
- How big can `n` be? **`10^18`.** We need `long long` / `long`; in JavaScript a `Number` is only exact up to `2^53`, about `9 · 10^15`, so we use `BigInt`.
- How many numbers? **Up to 20000.**

### Questions about the output

- How big is `f(n)`? We will show it is at most **117** for `n ≤ 10^18`. So `int` is enough for the answers.
- Is the depth always `f(n) + 1`? We will see **why** it is, and why a careless counter prints `f(n)`.

### Questions about the frames

- What is a frame here? **One call of `steps` that has started and not yet returned.** Each one has its own `n`, its own `level` and its own `rest`.
- When is the stack deepest? **When the base case runs**, because every call before it is still waiting for an answer.
- Do we print the frame count for the loop version? **No**: the question is about the recursive function, which is why the function carries `level`.

### Questions about the recursion

- How deep does it go? At most **118 frames**. That is tiny, even though `n` is huge.
- How many calls in total? The same as the depth: each call makes **one** call, so the calls form a single chain.

> **Note:** "How deep?" and "how many calls?" have the same answer only when every call makes at most one recursive call. In the Ackermann problem the answers were 4000 and 8 million; here both are at most 118.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  f = 0, frames = 1
```

**Why this example?** It is the base case. It shows that the depth is not `f(n)`: zero steps still need one frame, the call itself.

```text
n = 8   ->  8 → 4 → 2 → 1   ->  f = 3, frames = 4
```

**Why this example?** A power of two only halves. It shows the fastest way down: `f(2^k) = k`.

```text
n = 7   ->  7 → 6 → 3 → 2 → 1   ->  f = 4, frames = 5
```

**Why this example?** It mixes the two rules. Each `− 1` is followed by a halving, because an odd number minus 1 is even.

```text
n = 10^18   ->  f = 82, frames = 83
```

**Why this example?** It is the biggest input. A loop that subtracted 1 each time would need `10^18` steps; this rule needs 82.

We will use the first sample for the hand run: `7` uses both rules, and `1` is the base case alone.

Some observations:

- **An odd step is always followed by an even step.** `n` odd means `n − 1` is even, so the next step halves.
- So in every **two** steps, the number is at least **halved**. That is why the path is short.
- Halving `10^18` takes about 60 halvings to reach 1 (because `2^60` is about `1.15 · 10^18`). With at most one `− 1` before each halving, `f(n)` is at most about `2 · 60 = 120`.
- Each call makes exactly one call, so the frames form **one chain**: the deepest point is the base case, with every earlier frame still waiting below it.

### Brute force

The most direct idea is a loop that follows the rule and counts:

```python
count = 0
while n != 1:
    if n % 2 == 0:
        n //= 2
    else:
        n -= 1
    count += 1
```

This is correct and fast, about 120 steps at most. The depth question has no meaning for a loop (there is only one frame), so the brute force prints `count + 1` for the frames, which is what the recursion will show us.

A different "brute force" idea, which does **not** work, is worth seeing because people try it: count down by 1 every time, `f(n) = 1 + f(n − 1)`. For `n = 10^18` that is `10^18` calls. It would never finish, and as a recursion it would overflow the stack long before that. **The halving rule is what makes the problem possible.**

### Optimal

Let's use the **leap of faith**. Suppose the call on the next number already returns the right number of steps from there. Then from `n` it is one more step.

- **Base case:** `n == 1`. Zero steps. This frame is the deepest one, so we record its `level`.
- **Even `n`:** `rest = steps(n / 2, level + 1)`, return `1 + rest`.
- **Odd `n`:** `rest = steps(n − 1, level + 1)`, return `1 + rest`.

```python
deepest = 0

def steps(n, level):
    global deepest
    if n == 1:
        deepest = level
        return 0
    if n % 2 == 0:
        rest = steps(n // 2, level + 1)
    else:
        rest = steps(n - 1, level + 1)
    return 1 + rest
```

`main` calls `steps(n, 1)`: the first call is frame 1.

Let's run it by hand on `7` and draw the call stack with the frame numbers:

```text
frame 1: steps(7)  odd, calls steps(6)
  frame 2: steps(6)  even, calls steps(3)
    frame 3: steps(3)  odd, calls steps(2)
      frame 4: steps(2)  even, calls steps(1)
        frame 5: steps(1)  base case, deepest = 5, returns 0
      frame 4: returns 1 + 0 = 1
    frame 3: returns 1 + 1 = 2
  frame 2: returns 1 + 2 = 3
frame 1: returns 1 + 3 = 4
```

At the moment `steps(1)` runs, all five frames are on the stack: `7`, `6`, `3`, `2` and `1`. **There is one frame per number on the path, and the path has one more number than it has steps.** That is why the depth is `f(n) + 1`.

> **Note:** Steps are the arrows `→`; frames are the numbers. Four arrows join five numbers. This is the same off-by-one as fence posts and fence panels: count the thing you are asked for.

#### How does `level` travel?

`level` is a **parameter**, so every frame has its own copy, just like `n`. Frame 1 gets `level = 1`. When it calls the next number, it passes `level + 1`, so the new frame gets 2, and so on. Nobody changes a `level` after it is set: frame 3 still has `level = 3` when its call comes back.

This means the frame number is known on the way **down**, while the steps are known only on the way **up**. The step count starts at 0 in the base case and grows by 1 in each frame as the stack unwinds. The frame number starts at 1 in the first call and grows by 1 in each new frame as the stack grows. They move in opposite directions, and they meet at the base case: its `level` is the depth, and its return value 0 starts the count.

Could we skip `level` and still print the depth? Yes: since the calls form one chain, the depth is always `f(n) + 1`. But in a function that makes two calls, like Ackermann, the depth is **not** the number of steps plus one, and a `level` parameter is the simple way to measure it. Learning to carry it here makes it easy later.

#### Recap

1. Each step at least halves `n` within two steps, so the recursion is shallow.
2. There is one frame per number on the path, so the depth is `f(n) + 1`.
3. The base case is the deepest frame, so it records `level`.
4. `n` needs 64 bits, but the answers fit in `int`.

#### Why is it at most 117?

Let's look at the numbers in **binary**, because halving and subtracting 1 are simple there:

- Halving an even number removes its last binary digit, which is a `0`. For example `110 → 11` (6 to 3).
- Subtracting 1 from an odd number turns its last digit from `1` to `0`. For example `111 → 110` (7 to 6).

So every `1` digit except the leading one costs one `− 1` step, and every digit except the leading one costs one halving step. If `n` has `b` binary digits and `c` of them are `1`:

**`f(n) = (b − 1) + (c − 1)`.**

Check: `7 = 111` has `b = 3`, `c = 3`, so `f = 2 + 2 = 4` ✓. `8 = 1000` has `b = 4`, `c = 1`, so `f = 3 + 0 = 3` ✓.

For `n ≤ 10^18`, `n` has at most 60 binary digits. The largest `f` comes from a 60-digit number with as many `1`s as possible while staying below `10^18`. That number is `864691128455135231`, which is `1011111...1` in binary (a `1`, a `0`, then 58 `1`s): 60 digits with 59 ones, so `f = 59 + 58 = 117` and the depth is 118. Our recursion is never deeper than that, so it is safe in every language.

> **Note:** We do not need this formula in the code. It is a check, and it is a **proof that the depth is small**. Proving the depth is small is part of solving any recursion problem with a large input.

#### Wrong turns worth seeing

**1. Always halve.** "Halving is the fast part, so just halve":

```python
def steps(n, level):
    if n == 1:
        return 0
    return 1 + steps(n // 2, level + 1)
```

`7 // 2 = 3`, so it goes `7 → 3 → 1` and answers 2 instead of 4. Integer division quietly did the `− 1` step without counting it. **Lesson: follow the rule as written; a shortcut that skips a case changes the answer, not just the speed.**

**2. Frames from 0.** Starting the first call at `level = 0` numbers the frames `0, 1, 2, ...`, and then the deepest frame's number is `f(n)`, not the count of frames. For `7` it prints `4 4` instead of `4 5`, and for `1` it prints `0 0`, as if the call `steps(1)` were not on the stack at all. **Lesson: when you count with a "level", decide whether it counts frames (start at 1) or calls below you (start at 0).**

**3. A 32-bit `n`.** Reading `n` as an `int` fails for anything above `2147483647`. In Java, `Integer.parseInt("1000000000000000000")` throws an exception and the program crashes. In C++ the read fails and the value is wrong. **Lesson: check the type against the biggest input, `10^18` here, before writing anything else.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `n == 1`, returning 0 and recording the level? Yes.
- Do even numbers go to `n / 2` and odd ones to `n − 1`? Yes, never the other way.
- Does the first call use `level = 1`? Yes, so the depth is the count of frames.
- Is `deepest` reset for every `n`? Yes, in `main`, before each call.
- Is `n` a 64-bit number (`BigInt` in JavaScript)? Yes.
- Is the depth safe? At most 118 frames.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: showing that the depth is small, and counting frames correctly.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the calls go down the path of 7 with their frame numbers, the base case records the deepest frame, and the counts come back up.

[[visual:halving-dry-run]]

### What is the time complexity?

`f(n) + 1` calls, each `O(1)`. Since `f(n) ≤ 2 · log₂ n`, the time complexity is `O(log n)` per number, and `O(t · log n)` overall: at most about 2.4 million calls for 20000 numbers.

### What is the space complexity?

The stack holds `f(n) + 1` frames at the deepest point: `O(log n)`, at most 118 here.

### Interesting observations

- A recursion on a huge number can be shallow, as long as the number **shrinks fast**. Halving makes the depth about `log n`; subtracting 1 would make it `n`.
- In a chain recursion (each call makes one call), **depth = number of calls = steps + 1**.
- The binary view turns the rule into counting digits: `f(n) = (b − 1) + (c − 1)`. Powers of two are the fastest (`c = 1`); numbers like `2^k − 1` are the slowest for their size.
- The base case is the deepest frame, so it is the natural place to record the depth.

- Compare with the Collatz problem in this chapter: there the value can **grow** (`3n + 1`) and the path can be 524 steps long; here the value never grows and the path is at most 117 steps for numbers a million million times bigger.
- The two outputs are linked by one fact about chains, but they are computed in different ways: one by return values, one by a parameter. That is a good habit for any recursion where you need to know "where am I?" as well as "what is the answer?".

### Common mistakes

- Halving odd numbers too (integer division hides the missing step).
- Starting the level at 0 and printing `f(n)` as the depth.
- Reading `n` into an `int`.
- Forgetting to reset `deepest` before each `n`. Here it would still be right by luck, because the base case always overwrites it, but in other problems a stale global gives wrong answers.
- Using a `Number` for `10^18` in JavaScript: `10^18 − 1` is not exact there.

### Edge cases our tests check

`n = 1` (0 steps, 1 frame), `n = 2` and `n = 3`, powers of two up to `2^59`, numbers with many `1` bits, the deepest case `864691128455135231` (117 steps, 118 frames), the largest input `10^18`, values just above `2^31`, and 20000 numbers at once.

### Interview follow-ups

- "Find `f(n)` without recursion or a loop over steps." Count the binary digits and the `1`s: `f(n) = (b − 1) + (c − 1)`.
- "What if an odd number may also go to `n + 1`, and you want the fewest steps?" Now there is a choice. For odd `n`, going to whichever of `n − 1` and `n + 1` is divisible by 4 is best (except `n = 3`). Proving that is a nice greedy exercise.
- "How deep would `f(n) = 1 + f(n − 1)` go for `n = 10^18`, and what would happen?" `10^18` frames: a stack overflow almost at once.

**Reflection links a new idea to an old one: the lesson said depth matters more than the size of the input, and here a `10^18` input needs only 118 frames because each pair of steps at least halves it.**
