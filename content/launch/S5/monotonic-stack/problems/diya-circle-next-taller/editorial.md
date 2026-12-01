## Problem

**`n` diyas stand in a circle. For every diya, walk clockwise and count the steps to the first diya with a strictly taller flame; print `-1` if there is none. Do it with a stack of indices in `O(n)`.**

```text
Input           Output
2               2 1 -1 1 2 1
6               -1
6 2 7 2 5 3
1
9
```

From `6` the first taller flame is `7`, two steps away. `7` is the tallest, so it gets `-1`. From `5` Meera passes `3` and then reaches `6`, across the start of the circle: 2 steps. A circle with one diya has nothing taller: `-1`.

## Understand The Problem

Let's not jump to code. In the lesson we found the next greater element in a **row**: the answer was always to the right, and the elements at the end of the row with no answer got `-1`. Here the row is bent into a **circle**. The last diya's neighbour is the first diya. That one change breaks the plain one-pass code, and we must see exactly where.

> **Note:** In an interview, the first question for any "next greater" problem is: "row or circle?" The second is: "strictly greater, or greater or equal?" Both answers change the code, and both are easy to miss.

Let's break the statement into its **key parts**:

- The diyas form a **circle**: after diya `n` comes diya `1`.
- Meera walks **clockwise** only, which in the input is "to the right, then wrap to the start".
- She stops at the first flame that is **strictly taller**. An **equal** flame does not stop her.
- We print the **number of steps**, not the height and not the diya number.
- If nothing in the circle is taller, the answer is **`-1`**.
- There are several circles in one input, and all sizes add up to at most `10^5`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> stepsToTaller(const vector<long long>& h) {
    // a stack of indices that still wait for a taller flame
    // walk the circle so that every diya can see every other diya once
    // when a diya is answered, write the number of steps into ans[index]
}
```

We don't know every line yet. But we know the function takes the heights, keeps indices on a stack, and returns one number per diya.

### Questions about the input

- Can `n` be 1? **Yes.** One diya has no other diya, so the answer is `-1`.
- Can two flames have the same height? **Yes**, and an equal flame is **not** an answer.
- How tall can a flame be? **Up to 10^6**, so heights fit in a 32-bit `int`. We never add them.
- How many diyas in all? **Up to `10^5`** over all circles.

### Questions about the walk

- Does Meera ever walk past her own diya? **No.** If no other diya is taller, she comes back to her own diya, which is not taller than itself, and the answer is `-1`.
- So what is the biggest possible answer? **`n - 1`**: the taller diya is the one just before hers.
- Is the answer ever `0`? **No.** She always takes at least one step.

> **Note:** The biggest answer is `n - 1`, not `n`. This tells us how far we must walk: each diya only needs to look at the next `n - 1` diyas. A walk of two laps is more than enough for every diya.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We count positions from 0 in the code, so diya `1` of the story is index `0`.

```text
h = 1 2 3 4 5        ->   1 1 1 1 -1
```

**Why this example?** A rising row. Every diya's answer is its right neighbour, and the last one, `5`, is the tallest. No wrap is needed. The plain row algorithm from the lesson gives the right answer here, so this example alone would hide the problem.

```text
h = 5 4 3 2 1        ->   -1 4 3 2 1
```

**Why this example?** A falling row. In a row, everybody would get `-1`. In a circle, every diya after the first finds `5` by walking across the start. The diya `4` walks past `3`, `2`, `1` and then reaches `5`: 4 steps, which is `n - 1`, the biggest answer possible.

```text
h = 5 5 3 5          ->   -1 -1 1 -1
```

**Why this example?** Equal heights. The three `5`s are all the tallest. None of them is strictly taller than another, so all three get `-1`. Only `3` has an answer.

Some observations:

- In a row, the stack algorithm leaves some indices on the stack at the end. In a circle, those are exactly the diyas whose taller diya is **before** them, across the start.
- Every diya needs to look at most `n - 1` diyas ahead.
- An equal flame is not an answer, so the pop condition must be a **strict** `<`.

### Brute force

The most direct idea follows the story: from every diya, walk clockwise one step at a time and stop at the first taller flame.

```python
for i in range(n):
    ans[i] = -1
    for d in range(1, n):
        if h[(i + d) % n] > h[i]:
            ans[i] = d
            break
```

The `% n` does the wrap: index `n` becomes `0`, index `n + 1` becomes `1`, and so on. This is correct, and it is the program we use to check the fast one on small tests.

How slow is it? In the worst case every diya walks almost the whole circle. Take the falling row `n, n - 1, ..., 1`: diya `k` walks `k` steps, so the total is about `n^2 / 2`. For `n = 10^5` that is `5 · 10^9` steps. Far too many.

### Optimal

First recall the row version from the lesson. We walk left to right. A stack holds the indices that **still wait** for a taller flame. When a new index `i` comes, every waiting index with a shorter flame has found its answer: pop it and write the answer. Then push `i`. The heights on the stack never go up from bottom to top, so the pops always take the shortest waiting flames first.

What goes wrong in a circle? After one pass, some indices are still on the stack. In a row they would get `-1`. In a circle they have not finished their walk: they still need to look at the diyas **before** them.

So here is the trick: **walk the circle twice**. Let `k` run from `0` to `2n - 1` and look at diya `i = k % n`. In the first lap (`k < n`) we do exactly the row algorithm. In the second lap (`k ≥ n`) we only **answer** waiting diyas. We never push in the second lap, because every diya is already on the stack once, and we do not want it to wait twice.

The number of steps is easy with `k`. A waiting diya `top` was pushed at `k = top`. It is answered at some later `k`. Meera walked from `top` to `k`, so the answer is **`k - top`**. It works the same in both laps: in the second lap `k` is bigger than `n`, so `k - top` counts the steps across the start correctly.

```python
for k in range(2 * n):
    i = k % n
    while stack and h[stack[-1]] < h[i]:
        top = stack.pop()
        ans[top] = k - top
    if k < n:
        stack.append(i)
```

**Why is the first pop the first taller diya?** Look at a waiting diya `w`. Every index above it on the stack has a flame at most `h[w]`, because the heights never go up from bottom to top. When a taller flame `x` arrives, the `while` loop pops everything above `w` (all of them are at most `h[w]`, so shorter than `x`), and then pops `w`. And before `x`, no flame taller than `h[w]` came, or it would have popped `w` earlier. So `w` is popped exactly at the first taller flame after it.

**Why is two laps enough?** Diya `w` is pushed at `k = w`. Between `k = w + 1` and `k = w + n - 1` the walk visits every other diya once. Because `w + n - 1 ≤ 2n - 1`, all of those `k` values are inside our two laps. If one of them is taller, `w` is answered there. If none is, no other diya is taller, and `w` keeps its `-1`. The answer `k - top` is always between `1` and `n - 1`.

Let's run it by hand on the first circle of sample 1, `h = 6 2 7 2 5 3`. The stack shows indices, with the heights after the colon.

```text
k  i  h[i]  what happens                          stack (index:height)
0  0  6     push 0                                0:6
1  1  2     6 is not < 2; push 1                  0:6 1:2
2  2  7     pop 1, ans[1] = 2-1 = 1               0:6
            pop 0, ans[0] = 2-0 = 2               (empty)
            push 2                                2:7
3  3  2     push 3                                2:7 3:2
4  4  5     pop 3, ans[3] = 4-3 = 1               2:7
            7 is not < 5; push 4                  2:7 4:5
5  5  3     push 5                                2:7 4:5 5:3
--- second lap: answer only, no pushes ---
6  0  6     pop 5, ans[5] = 6-5 = 1               2:7 4:5
            pop 4, ans[4] = 6-4 = 2               2:7
            7 is not < 6                          2:7
7  1  2     nothing                               2:7
8  2  7     7 is not < 7: equal is not taller     2:7
9  3  2     nothing                               2:7
10 4  5     nothing                               2:7
11 5  3     nothing                               2:7
end: index 2 is still waiting, so ans[2] = -1
```

The answer is `2 1 -1 1 2 1`, as expected. Look at the end of the first lap: the stack held `7, 5, 3`. In a row these three would all be `-1`. The second lap found answers for `5` and `3` at the start of the circle, and only the tallest diya was left.

> **Note:** At `k = 8` the walk meets index 2 again, the diya that is still waiting. The strict `<` is what keeps it from popping itself. With `<=` it would pop itself and write `k - top = 6`, which is `n`, an impossible answer.

#### A wrong turn: one lap only

The first idea most people write is the row code, unchanged:

```python
for i in range(n):
    while stack and h[stack[-1]] < h[i]:
        top = stack.pop()
        ans[top] = i - top
    stack.append(i)
```

On `6 2 7 2 5 3` it prints `2 1 -1 1 -1 -1`. The diyas `5` and `3` are left on the stack, so they keep `-1`, but `6` is right there across the start. On a falling row every answer except one is wrong. **Lesson: a circle is a row that keeps going. When the row algorithm stops, ask what the waiting elements would have seen if the row went on.**

#### A wrong turn: `<=` instead of `<`

```python
while stack and h[stack[-1]] <= h[i]:
```

Now an equal flame pops a waiting diya. On `5 5 3 5` the first `5` is popped by the second `5` and gets `1`. But the statement says an equal flame does not count, so the answer is `-1`. **Lesson: before writing the comparison, say the tie rule out loud: "the same height does not stop her". That sentence decides between `<` and `<=`.**

#### A wrong turn: subtracting diya numbers

Someone walks two laps, but writes `ans[top] = i - top`, with `i = k % n`. In the first lap `i` and `k` are equal, so everything looks fine. In the second lap `i` has wrapped back to a small number. For `5` at index 4, answered by `6` at index 0, this gives `0 - 4 = -4`. **Lesson: measure distance along the walk (`k`), not by position in the array (`i`). Or fix it with `(i - top + n) % n`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop run for `2n` values of `k`? Yes: two laps.
- Do we push only when `k < n`? Yes: each diya waits once.
- Is the pop condition a strict `<`? Yes: equal flames do not count.
- Is the answer `k - top`, the steps along the walk? Yes.
- Do untouched diyas keep `-1`? Yes: we fill `ans` with `-1` first.
- Do we reset the stack for every circle? Yes: in C and Java, `top = -1` at the start of the function.

In C, Java and JavaScript the stack is a plain `int` array with a `top` index: `st[++top] = i` pushes, `st[top--]` pops. The stack never holds more than `n` indices, so an array of size `n` is enough.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the first lap pushes every diya, the second lap only answers the diyas that are still waiting.

[[visual:diya-circle-dry-run]]

### What is the time complexity?

The `for` loop runs `2n` times. The `while` loop inside looks dangerous, so we count stack moves instead. Every index is pushed exactly once (only in the first lap) and popped at most once. So over the whole run there are at most `n` pushes and `n` pops. The time complexity is `O(n)` per circle, `O(N)` over the whole input, where `N ≤ 10^5` is the sum of all `n`. That is about `3 · 10^5` simple steps, against `5 · 10^9` for the brute force.

### What is the space complexity?

The stack and the answer array each hold `n` numbers: `O(n)` extra space.

### Interesting observations

- After the first lap, the stack holds the diyas with no taller diya to their **right**. They are a non-increasing run: the tallest diya at the bottom, then the tallest after it, and so on.
- The second lap can only pop. So it can never make the stack bigger, and it ends with only the tallest diyas left, all of the same height.
- The diyas that end with `-1` are exactly the diyas with the **maximum** height. If the maximum appears three times, three diyas get `-1`.
- The answer for a diya is never `0` and never more than `n - 1`.

### Common mistakes

- Using the row algorithm with one lap: answers across the start are lost.
- Popping with `<=`: equal flames are counted as taller.
- Writing `i - top` with `i = k % n`: negative answers in the second lap.
- Pushing in the second lap too: a diya waits twice, and it can be answered with a distance bigger than `n - 1`.
- Forgetting to clear the stack between circles in C or Java: old indices answer the new circle.

### Edge cases our tests check

A single diya, two diyas in both orders, all flames equal, a falling row where almost every answer wraps, a rotated rising row, several tallest diyas of the same height, the biggest answer `n - 1`, `10^4` tiny circles in one input, and one circle of `10^5` diyas.

### Another way: copy the circle

Another common way to handle a circle is to write the heights twice, `h + h`, and run the plain row algorithm on the `2n` values. The answer for diya `i` is then the answer for position `i` in the doubled row. It gives the same result, but it needs a second array of `2n` heights. Our loop with `k % n` is the same idea without the copy: `k` walks the doubled row, and `k % n` reads it from the original.

### Testing it yourself: a stress test

To trust the fast code, compare it with the brute force on many small random circles. Make heights from only `1` to `3`, so equal flames are common, and sizes from `1` to `8`. Run both programs on a few thousand circles and stop at the first difference. The wrong turns above all fail within the first few hundred circles. Small tests find bugs; big tests only find slowness.

### Why indices and not heights?

Could the stack hold the heights instead? It could tell us **when** a diya is answered, but not **which** diya. With two flames of height `2` waiting, a height alone cannot say where to write the answer, and it cannot give the number of steps. An index gives both: the height is `h[top]`, the place for the answer is `ans[top]`, and the steps are `k - top`. This is the lesson's rule again: **store indices, read values through them.**

### Interview follow-ups

- "Print the height of the taller flame, not the steps." Write `h[i]` instead of `k - top`.
- "Walk counter-clockwise." Run `k` from `2n - 1` down to `0`, or reverse the array first.
- "The first strictly **shorter** flame." Flip the comparison to `>`: the stack becomes non-decreasing.
- "How many diyas have the answer `-1`?" Count the indices left on the stack at the end: they are the diyas with the maximum height.

**Reflection links a new idea to an old one: the lesson's stack answered "next greater to the right" in one pass over a row; a circle is the same row seen twice, so a second lap that only pops gives every waiting element the rest of its walk.**
