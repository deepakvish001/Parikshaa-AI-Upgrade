## Problem

**From student `s`, follow the arrows `nxt` to find the `k`-th person in the chain (the start is the 1st). Print that person's room, or `none` if the chain ends first.**

```text
Input                    Output
6 3                      309
101 204 117 309 222 150  none
4 0 1 2 3 0              101
5 4
6 2
3 2
```

From 5 the notice goes 5, 3, 1, 4, 2: the 4th person is student 4 in room 309. Student 6 tells nobody, so there is no 2nd person. From 3 the 2nd person is student 1 in room 101.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask two: "is `k` counted from 0 or from 1?" and "what if the chain is shorter than `k`?"

Let's break the statement into its **key parts**:

- The start is person **1**, not person 0. So the `k`-th person is **`k - 1` moves** away.
- Each move is `cur = nxt[cur]`, following one arrow.
- `0` is **null**. Once we are there, there is no person to read and no arrow to follow.
- The answer is a **room** (`val`), not a student number.
- If the chain ends before `k` people, print **`none`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int kthValue(int start, int k, const vector<int>& val, const vector<int>& nxt) {
    // move at most k - 1 times, stopping early at 0
    // if we stand on 0, return -1; else return val[cur]
}
```

We don't know every line yet, but we know the loop has two ways to stop: enough moves, or null.

### Questions about the input

- Can `k` be 1? **Yes**, then the answer is the start's room.
- Can `k` be bigger than `n`? **Yes**, up to 10000. The answer is then surely `none`.
- Can the passing loop forever? **No.**
- Can two students have the same room? **Yes.**
- How big? **Up to 1000 students and 1000 questions.**

### Questions about the output

- Room numbers: **1 to 10^6**.
- When the chain is too short: **`none`**, never a room.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
chain from 5: 5 -> 3 -> 1 -> 4 -> 2 -> null      k = 4   ->  room of 4 = 309
```

**Why this example?** A normal case. Count people, not moves: 5 is 1st, 3 is 2nd, 1 is 3rd, 4 is 4th. That is 3 moves.

```text
chain from 6: 6 -> null                           k = 2   ->  none
```

**Why this example?** The chain has only one person. The second move would have to follow the arrow of null. This is where a missing null check prints garbage or crashes.

```text
chain from 2: 2 -> 3 -> null                      k = 10000   ->  none
```

**Why this example?** `k` is far beyond the chain. A loop that always makes `k - 1` moves does 9999 moves for nothing, and stands on null at the end.

Some observations:

- The loop must stop on **whichever comes first**: `k - 1` moves done, or `cur == 0`.
- After the loop, `cur == 0` means "fewer than `k` people". Any other `cur` is the answer.
- Each question walks at most `min(k - 1, n)` steps.

### Brute force

The simplest correct idea: for each question, walk the whole chain from `s` and write every room into a list. Then if `k ≤ len(list)` print `list[k - 1]`, else `none`.

```python
chain = []
cur = s
while cur != 0:
    chain.append(val[cur])
    cur = nxt[cur]
print(chain[k - 1] if k <= len(chain) else "none")
```

It is correct, and with 1000 students it is fast enough. But it walks past the `k`-th person for no reason. It is our `brute.py`.

### Optimal

Walk only as far as needed. Keep `cur` and a counter `steps`.

```python
def kth_value(start, k, val, nxt):
    cur = start
    steps = 0
    while steps < k - 1 and cur != 0:
        cur = nxt[cur]
        steps += 1
    return -1 if cur == 0 else val[cur]
```

Let's run it by hand on the first question of the first sample, `s = 5`, `k = 4`, from the start:

```text
cur = 5   steps = 0   0 < 3 and 5 != 0, move
cur = 3   steps = 1   1 < 3 and 3 != 0, move
cur = 1   steps = 2   2 < 3 and 1 != 0, move
cur = 4   steps = 3   3 < 3 is false, stop
answer val[4] = 309
```

And the second question, `s = 6`, `k = 2`:

```text
cur = 6   steps = 0   0 < 1 and 6 != 0, move
cur = 0   steps = 1   stop
answer none
```

> **Note:** The order inside the condition matters with real pointers. In C++ `while (steps < k - 1 && cur != nullptr)` is safe because the loop body is the only place `cur->next` is read, and it runs only when `cur` is not null.

A wrong turn worth seeing: "make `k - 1` moves, then check". With real pointers, `cur = cur->next` on a `nullptr` crashes in C++ and throws `NullPointerException` in Java. With our arrays it does not crash: `nxt[0]` is 0, so `cur` stays at 0 and the code prints `val[0] = 0`, a room that does not exist. **Lesson: check for null before every move, not once at the end.**

A second wrong turn is counting from 0: making `k` moves instead of `k - 1`. Every answer is then the person after the right one. **Lesson: when the start counts as the 1st, the `k`-th is `k - 1` arrows away.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `k = 1` make zero moves and return the start's room? Yes.
- Does the loop stop at `cur == 0` before reading `nxt[cur]` again? Yes.
- Is `-1` printed as `none`? Yes.
- Is a room never `-1`? Yes, rooms are at least 1, so `-1` is a safe signal.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each move follows one arrow, and the loop stops on either the `k`-th person or null.

[[visual:relay-dry-run]]

### What is the time complexity?

Each question makes at most `min(k - 1, n)` moves, so the time complexity is `O(q · n)` in the worst case, at most about 10^6 moves here.

### What is the space complexity?

`O(n)` for the arrays. Each question needs only `cur` and `steps`.

### Interesting observations

- The loop has **two exits**, and after it you must ask which one happened. Here `cur == 0` tells you.
- Using index 0 as null makes the bug quiet: it prints 0 instead of crashing. Quiet bugs are worse; that is why tests must check it.
- For a real linked list, "the `k`-th node" is the same loop with `cur = cur->next`.

### Common mistakes

- No null check: walking off the end.
- `k` moves instead of `k - 1`: off by one.
- Checking `nxt[cur] == 0` and stopping on the last person: prints the last room instead of `none`.
- Printing the student number instead of the room.

### Edge cases our tests check

`k = 1`, `k` equal to the chain length, one more than it, `k = 10000`, a chain through all 1000 students, students who tell nobody, shared rooms, and chains that merge.

### Interview follow-ups

- "Find the `k`-th node from the **end**." Walk once to get the length `L`, then take the `(L - k + 1)`-th from the start; or use two pointers `k` apart.
- "Answer 10^5 questions on a long chain." Store the chain in an array once, then each answer is one index.

**Reflection: a pointer walk needs two questions at every step: "have I gone far enough?" and "is there anything here?" Forget the second one and the walk falls off the end.**
