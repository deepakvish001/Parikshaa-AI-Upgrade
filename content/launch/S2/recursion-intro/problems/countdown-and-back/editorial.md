## Problem

**Print `n, n - 1, ..., 1` and then `1, 2, ..., n` on one line, using one recursive function `downAndBack(n)` and no loop.**

```text
Input    Output
3        3 2 1 1 2 3
```

Tanvi walks down from step 3 to step 1, then back up to step 3. Step 1 is called twice: when she lands on it and when she leaves it.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. A question like "is the middle number printed once or twice?" decides the base case.

Let's break the statement into its **key parts**:

- We get **one number** `n`.
- First we print the way **down**: `n` to 1.
- Then we print the way **back up**: 1 to `n`.
- The number 1 appears **twice in a row**. This is important, and it is where most mistakes happen.
- The line has exactly `2n` numbers, single spaces, no space at the end.

Before any logic, let's write the shape of the code:

```cpp
void downAndBack(int n) {
    // base case: n == 0
    // recursive case: something before the call, the call on n - 1, something after it
}
```

We know one function must make both halves of the line. The call stack will help: it goes down and then comes back.

### Questions about the input

- Can `n` be 0? **No**. There is at least one step.
- How big can `n` be? **5000.**
- How deep is the recursion? **`n + 1` frames**, at most 5001. This is safe in every language we use.

> **Note:** The output is twice as long as the depth. Depth counts frames waiting at the same time, not how many numbers we print.

### Questions about the output

- One line, `2n` numbers.
- For `n = 1` the line is `1 1`, never just `1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1   ->  1 1
```

**Why this example?** It is the smallest input, and it shows the trap at once: the only step is called twice.

```text
2   ->  2 1 1 2
```

**Why this example?** It is the first input with a real "down" and a real "up" part.

```text
3   ->  3 2 1 1 2 3
```

**Why this example?** Put it next to the one above. The line for 3 is `3`, then the whole line for 2, then `3`. This is the pattern we need.

We will use `n = 3` for our hand run. It is small but has three frames.

Some observations:

- The answer for `n` **contains** the answer for `n - 1` in the middle.
- So `downAndBack(n)` = `n`, then `downAndBack(n - 1)`, then `n`.
- When `n - 1` becomes 0, the middle part is empty.

### Brute force

The direct idea is two loops:

```python
for k in range(n, 0, -1):
    out.append(k)
for k in range(1, n + 1):
    out.append(k)
```

This is correct, and it is how you would write it in real code. But it needs two loops and two ranges. Recursion does it with one function, because the stack goes down and comes back by itself.

### Optimal

Let's use the **leap of faith**. Suppose `downAndBack(n - 1)` already works: it adds `n-1 ... 1 1 ... n-1`. Then `downAndBack(n)` only has to put `n` before it and `n` after it:

```python
def down_and_back(n):
    if n == 0:
        return
    out.append(n)
    down_and_back(n - 1)
    out.append(n)
```

The **base case** is `n == 0`: no steps left, so we add nothing. The **recursive case** adds `n` on the way down, trusts the call for `n - 1`, and adds `n` again on the way back.

Let's run it by hand on `n = 3`, starting from the first call. Each frame has its own `n`:

```text
frame            before the call   after the call
downAndBack(3)   adds 3            adds 3 (last)
downAndBack(2)   adds 2            adds 2
downAndBack(1)   adds 1            adds 1
downAndBack(0)   base case, adds nothing
```

- `downAndBack(3)` adds 3: line `3`. It calls `downAndBack(2)` and waits.
- `downAndBack(2)` adds 2: line `3 2`. It calls `downAndBack(1)`.
- `downAndBack(1)` adds 1: line `3 2 1`. It calls `downAndBack(0)`.
- `downAndBack(0)` is the base case. It returns at once.
- `downAndBack(1)` continues after its call and adds 1: line `3 2 1 1`.
- `downAndBack(2)` adds 2, then `downAndBack(3)` adds 3: line `3 2 1 1 2 3`.

> **Note:** The two 1s come from the **same** frame, `downAndBack(1)`: one add before its call and one after. The base case adds nothing; it only turns the trip around.

A wrong turn worth seeing: it is tempting to stop at `n == 1`, "because step 1 is the bottom":

```python
if n == 1:
    out.append(1)
    return
```

Now step 1 adds 1 once and returns, so the line for 3 is `3 2 1 2 3`. **Lesson: choose the base case where nothing is left to do (`n == 0`), and let the normal recursive case handle the smallest real step.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is there an add before **and** after the call? Yes.
- Does the base case add nothing? Yes.
- Does every call move towards 0? Yes, `n - 1`.
- Is the output exactly `2n` numbers? For 3 we count six. Yes.

[[code-tabs]]

Notice how short this part is. The real work was in seeing the pattern.

## Testing / Reflection

Let's watch the code on the first sample, `n = 3`: three adds on the way down, the base case, and three adds on the way back.

[[visual:down-and-back-dry-run]]

### What is the time complexity?

There are `n + 1` calls, each doing `O(1)` work, so the time complexity is `O(n)`. We add `2n` numbers in total.

### What is the space complexity?

The stack holds up to `n + 1` frames, so it is `O(n)`, and the output list holds `2n` numbers.

### Interesting observations

- One recursive function gives a mirror image: whatever runs before the call appears in reverse order after it.
- The two halves come from the same frames. Each frame is "visited" twice: once going down, once coming back.
- This is the "enter and leave" shape from the lesson, with numbers instead of words.

### Common mistakes

- Base case at `n == 1` that adds 1 once: the middle 1 is lost.
- Forgetting the add after the call: only the way down is printed.
- Putting both adds after the call: the line becomes `1 1 2 2 3 3`.
- A trailing space at the end of the line.

### Edge cases our tests check

`n = 1` (just `1 1`), small odd and even values, the switch to two digits at 10, and `n = 5000`, which prints 10,000 numbers from a 5001-frame stack.

### Interview follow-ups

- "Print only the way back up." Remove the add before the call.
- "Print the middle number only once." Add the number before the call, and after the call only if `n > 1`.

**Reflection links a new idea to an old one: two loops that go down and up are what the call stack gives us for free, because every frame waits and then continues.**
