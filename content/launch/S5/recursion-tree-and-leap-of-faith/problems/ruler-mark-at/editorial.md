## Problem

**The ruler pattern is `R(1) = [1]` and `R(k) = R(k - 1), k, R(k - 1)`. For each question `(k, p)`, print the mark at position `p` of `R(k)`, without building it.**

```text
Input    Output
3        1
3 5      4
4 8      2
4 10
```

`R(3) = 1 2 1 3 1 2 1`, so position 5 holds 1. Position 8 is the middle of `R(4)`, so it holds 4. Position 10 of `R(4)` lies in its right copy of `R(3)`, at position 2 there, which holds 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "are positions counted from 0 or from 1?", "how long is `R(k)`?" and "how big can `p` be?"

Let's break the statement into its **key parts**:

- `R(k)` is made of **three pieces**: a copy of `R(k - 1)`, one mark `k`, and another copy of `R(k - 1)`.
- Positions are counted **from 1**. Position 1 is the first mark.
- The length of `R(k)` is **`2^k - 1`**, so the middle mark `k` is at position **`2^(k - 1)`**.
- `k` goes up to **60**, so `R(k)` can have more than `10^18` marks. **We cannot build it.**
- We get up to **`10^4` questions**, each with its own `k`.

Why does "from 1" matter so much? With positions from 1, the middle of `R(k)` is exactly `2^(k - 1)`, a clean power of two. If you store the ruler in an array that starts at index 0, the middle sits at index `2^(k - 1) - 1`. Mixing the two is the classic source of off-by-one bugs, so pick one and keep it. We keep positions from 1 everywhere, and convert only when the brute force reads its list.

Let's check the length claim with the leap of faith before we use it. `R(1)` has `1 = 2^1 - 1` mark. If `R(k - 1)` has `2^(k - 1) - 1` marks, then `R(k)` has two of those plus one: `2 · (2^(k - 1) - 1) + 1 = 2^k - 1`. The left copy fills positions `1` to `2^(k - 1) - 1`, so the next position, `2^(k - 1)`, is the middle.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int markAt(int k, long long p) {
    // middle = 2^(k - 1)
    // p is the middle: the answer is k
    // p is left of the middle: look inside the left copy of R(k - 1)
    // p is right of the middle: look inside the right copy of R(k - 1)
}
```

We don't know every line yet. But we know the function takes a ruler size and a position, and returns one small number between 1 and `k`.

### Questions about the input

- Can `k` be 1? **Yes.** Then `p` must be 1, and the answer is 1.
- How big is `k`? **Up to 60.**
- How big is `p`? **Up to `2^60 - 1`**, which is `1152921504606846975`. That needs **64 bits**.
- Is `p` always inside `R(k)`? **Yes**, `1 ≤ p ≤ 2^k - 1`.
- How many questions? **Up to `10^4`.**

### Questions about the output

- How big is the answer? **Between 1 and `k`**, so at most 60. An `int` is enough for the answer.
- Is it a position or a height? **A height.** We print the mark itself, not where it is.

> **Note:** The answer is small but the position is huge. The trap is in the middle values we compute on the way, especially `2^(k - 1)`. Always ask how big every value in your code gets, not only the input and the output.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Here is `R(4)` with its positions:

```text
position  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15
mark      1  2  1  3  1  2  1  4  1  2  1  3  1  2  1
          '------ R(3) -------'  ^  '------ R(3) -------'
                               middle
```

```text
k = 1, p = 1   ->  R(1) = [1]   ->  1
```

**Why this example?** It is the smallest ruler. Its only position, 1, is also its middle, because `2^(1 - 1) = 1`. So "p is the middle" already covers `k = 1`, and we may not need a separate base case.

```text
k = 4, p = 6   ->  6 < 8, so the left copy of R(3), position 6   ->  2
```

**Why this example?** It is left of the middle. The left copy starts at position 1 of `R(4)`, so position 6 of `R(4)` is position 6 of `R(3)`. Nothing changes but `k`.

```text
k = 4, p = 10  ->  10 > 8, so the right copy of R(3), position 10 - 8 = 2   ->  2
```

**Why this example?** It is right of the middle, the case where the position has to be shifted. Position 9 of `R(4)` is the first mark of the right copy, so position 10 is the second: `10 - 8 = 2`.

We will use the first sample for the hand run and the dry run: it has one question that goes right, one that hits the middle at once, and one that goes right and then left.

Some observations:

- The middle is the **only** mark of height `k` in `R(k)`. Every other mark belongs to a copy of `R(k - 1)`.
- Both copies are **the same list**. So the left copy and the right copy give the same answer for the same position inside them.
- The right copy starts at position `middle + 1`. So position `p` of `R(k)` is position **`p - middle`** of the right copy.
- Each step makes the ruler one size smaller. After at most `k - 1` steps we reach `R(1)`, whose only position is its middle. So the search always ends.

### Brute force

The most direct idea is to build `R(k)` from the rule and read position `p`:

```python
def build(k):
    if k == 1:
        return [1]
    half = build(k - 1)
    return half + [k] + half
```

Then the answer is `build(k)[p - 1]`, because Python lists start at index 0 and our positions start at 1.

It is correct, and it is a good way to check small cases. But look at the size:

```text
k     marks in R(k)
10    1023
20    1048575
30    1073741823
60    1152921504606846975
```

Already at `k = 30` the list needs about a billion numbers, gigabytes of memory. At `k = 60` it is hopeless. The time and the space are both `O(2^k)`. We need to find the mark without writing down the marks we skip.

### Optimal

Let's use the **leap of faith**. Assume `markAt(k - 1, q)` already returns the right mark for any position `q` of `R(k - 1)`. We don't ask how. We only decide which copy `p` falls in and which position it has there.

Let `middle = 2^(k - 1)`. There are three cases:

- **`p == middle`:** this is the tall mark in the middle. Return **`k`**. This is the base case.
- **`p < middle`:** `p` is inside the left copy, which starts at position 1. Return **`markAt(k - 1, p)`**.
- **`p > middle`:** `p` is inside the right copy, which starts at position `middle + 1`. Return **`markAt(k - 1, p - middle)`**.

```python
def mark_at(k, p):
    middle = 1 << (k - 1)
    if p == middle:
        return k
    if p < middle:
        return mark_at(k - 1, p)
    return mark_at(k - 1, p - middle)
```

Is the leap safe? In both recursive cases the new position is a real position of `R(k - 1)`. On the left, `1 ≤ p ≤ middle - 1 = 2^(k - 1) - 1`, exactly the length of `R(k - 1)`. On the right, `middle + 1 ≤ p ≤ 2^k - 1`, so `1 ≤ p - middle ≤ 2^(k - 1) - 1`. The smaller call gets a valid question, so by faith it gives the right answer, and our answer is right too.

Notice that `k = 1` needs no special line. For `k = 1`, `middle = 1` and the only valid `p` is 1, so the first case returns 1.

Now let's draw the recursion tree. In the previous problems of this chapter every call made two calls. Here each call makes **at most one** call, because `p` is in only one of the two copies. The tree is a single path:

```text
markAt(4, 10)    middle 8, 10 > 8: right, position 2
  markAt(3, 2)   middle 4, 2 < 4: left, position 2
    markAt(2, 2) middle 2, p == middle: returns 2
  markAt(3, 2)   returns 2
markAt(4, 10)    returns 2
```

Three frames on the stack at the deepest point, and the answer 2 is passed up unchanged. The mark does not change on the way up: the work is all in **choosing the path** down.

Let's also run the first question of the sample, `k = 3, p = 5`, and list the stack after every step, from the bottom frame to the top one:

```text
step 1  [markAt(3, 5)]                               middle 4, 5 > 4: go right with 5 - 4 = 1
step 2  [markAt(3, 5), markAt(2, 1)]                 middle 2, 1 < 2: go left with 1
step 3  [markAt(3, 5), markAt(2, 1), markAt(1, 1)]   middle 1, p == middle: return 1
step 4  [markAt(3, 5), markAt(2, 1)]                 returns 1
step 5  [markAt(3, 5)]                               returns 1
```

Check it against the list: `R(3) = 1 2 1 3 1 2 1`, and position 5 is the first mark after the middle 3, which is 1. The second question, `k = 4, p = 8`, is the middle of `R(4)` at once: one frame, answer 4. The third is the `markAt(4, 10)` path we drew above. So the printed lines are 1, 4 and 2.

> **Note:** time = calls × work per call. The ruler has `2^k - 1` marks, but we make at most `k` calls, each `O(1)`. We skip a whole copy of `R(k - 1)` at every step, which is why it is so fast. This is the same halving idea as binary search, written as recursion.

Let's do one more hand run on the hardest case for depth, the last mark of `R(60)`, `p = 2^60 - 1`. It is right of every middle:

```text
markAt(60, 2^60 - 1)  ->  right, position 2^59 - 1
markAt(59, 2^59 - 1)  ->  right, position 2^58 - 1
...
markAt(2, 3)          ->  right, position 1
markAt(1, 1)          ->  middle, returns 1
```

60 frames, the most this problem allows. That is tiny for any stack, so we don't need the big-stack thread from the lesson or an iterative rewrite. A frame here holds two numbers and a return address.

Let's count the calls exactly. A call returns as soon as `p` is the middle of its ruler. The mark at `p` is that ruler's size. So the calls go from `k` down to the answer, one per size: **`k - answer + 1` calls**. For the last mark, `60 - 1 + 1 = 60`. For the middle of `R(60)`, just 1.

Now the wrong turns. There are three, and each one is a mistake learners really make.

**Wrong turn 1: the right half off by one.** Someone writes `p - middle + 1`, thinking "the right copy starts at the middle". Try `R(2) = [1, 2, 1]` and `p = 3`. The right copy is `[1]`, and position 3 is its position 1. `p - middle = 3 - 2 = 1` is right; `p - middle + 1 = 2` asks for position 2 of `R(1)`, which does not exist. The other guess, `p - middle - 1`, gives 0, which does not exist either. **Lesson: test the mapping on the first position of the right copy, `p = middle + 1`. It must become 1.**

**Wrong turn 2: the order of the checks.** Someone writes the right-half test as `p >= middle` and puts it first. Then the middle itself goes right as position `middle - middle = 0`. Position 0 is not in any ruler, and the answer `k` is lost. In our wrong solution it slides down to the `k == 1` base and returns 1. **Lesson: when the three cases are `<`, `==` and `>`, write them so they cannot overlap, and check the equal case on purpose.**

**Wrong turn 3: the shift in 32 bits.** `1 << (k - 1)` looks right, and for small `k` it is. But in C++ and Java the literal `1` is an `int`, so the shift happens in 32 bits **before** the value is stored in your 64-bit variable. In Java, `1 << 31` is `-2147483648`, and since Java uses only the last 5 bits of the shift count, `1 << 32` is `1` again. In C++ a shift by 32 or more is undefined behaviour: the program may print anything. Writing `long middle = 1 << (k - 1);` does not help, because the damage is done on the right side. **Lesson: make the 1 itself 64-bit: `1LL << (k - 1)` in C++ and C, `1L << (k - 1)` in Java.** Python integers have no size limit, and in JavaScript we use `BigInt`, because a normal `Number` is exact only up to `2^53`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `middle` computed in **64 bits**? Yes, `1LL << (k - 1)` / `1L << (k - 1)`.
- Is `p` read as a **64-bit** number? Yes, `long long` / `long`, and `BigInt` in JavaScript.
- Is the equal case checked **first**? Yes, `p == middle` returns `k`.
- Does the right half map to **`p - middle`**? Yes: `middle + 1` becomes 1.
- Does `k = 1, p = 1` work? Yes: `middle = 1`, so it returns 1.
- Is the depth safe? At most 60 frames.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at how `k` and `p` shrink on the way down, and how the answer comes back up unchanged.

[[visual:ruler-mark-dry-run]]

### What is the time complexity?

Each question makes at most `k` calls of `O(1)` work, so `O(k)`. For all questions the time complexity is `O(t · k)`: at most `10^4 · 60 = 6 · 10^5` calls. The brute force is `O(2^k)` per question.

### What is the space complexity?

The stack holds at most `k` frames, so `O(k)`, at most 60. No list is ever built.

### Interesting observations

- The answer does **not depend on `k`** at all, as long as `p` is a valid position. Position 6 is 2 in `R(3)`, in `R(4)` and in `R(60)`: the left copy of `R(k)` is `R(k - 1)`, so every ruler starts with the smaller ones.
- In fact the answer is **1 + the number of zero bits at the end of `p`** in binary. `p = 8 = 1000` gives 4, `p = 10 = 1010` gives 2, `p = 5 = 101` gives 1. You can prove it with the same leap of faith: subtracting `middle = 2^(k - 1)` removes the highest bit and keeps the low bits, and a position equal to the middle has exactly `k - 1` zero bits after its 1. It is a nice check of your recursion, but the recursion is the idea this chapter wants.
- Because each call makes at most one call, the recursion is easy to turn into a loop: keep `k` and `p` in variables, and in a `while` loop either stop, or lower `k`, or lower `k` and subtract `middle`.

### How to test it yourself

The brute force is slow, but it is a perfect judge for small rulers. Build `R(16)` once with the brute force, which has 65535 marks, and compare `markAt(k, p)` with the list for every `k` from 1 to 16 and every valid `p`. That is about 131000 checks, and it runs in a second. If one of the three wrong turns is in your code, this finds it: the off-by-one breaks right halves, and the `>=` order breaks every middle. It does **not** find the 32-bit shift, because that only breaks for `k > 31`, where the brute force cannot go. For that one, test a few middles of big rulers by hand: `markAt(40, 2^39)` must be 40, and `markAt(60, 2^59)` must be 60.

### Common mistakes

- `1 << (k - 1)` with an `int` 1: wrong for `k > 31`.
- `p - middle + 1` or `p - middle - 1` on the right side.
- `p >= middle` checked before `p == middle`.
- Reading `p` into an `int`, or into a JavaScript `Number` when it passes `2^53`.
- Trying to build `R(k)` for large `k`.

### Edge cases our tests check

`k = 1`; every position of `R(2)` and the start of `R(3)`; both ends and the middle of `R(18)` and `R(60)`; the neighbours of the middle; middles nested inside right halves again and again (`R(10)` at 512, 768, 896, 960, giving 10, 9, 8, 7); the middles of `R(31)`, `R(32)` and `R(33)`, where a 32-bit shift first goes wrong; and `10^4` questions with `k` up to 60.

### Interview follow-ups

- "How many marks of height `h` are in `R(k)`?" Each copy of `R(k - 1)` has the same count, so for `h < k` the count doubles at every level: `2^(k - h)`.
- "What is the sum of the first `p` marks?" Split the same way: if `p` reaches past the middle, the whole left copy, the middle `k`, and a prefix of the right copy. Find the sum of a whole `R(k - 1)` first.
- "Write it without recursion." Use the loop from the observations.

**Reflection: when a structure is built from smaller copies of itself, find which copy holds your answer, step into it, and trust the smaller call. You never need to see the whole structure, only the one path through it.**
