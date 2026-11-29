## Problem

**We get the token numbers of a queue from the front to the back. We must return a new array with the same numbers from the back to the front, using a reverse loop inside a function `reverseQueue(a)`.**

```text
Input                Output
6                    5 41 8 27 3 14
14 3 27 8 41 5
```

The person at the back holds `5`, so `5` comes first. The person at the front holds `14`, so `14` comes last.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n`, the **number of people**, and then `n` **token numbers**, from the front to the back.
- We must **return a new array** of the same size `n`. We do not print inside the function; the harness prints.
- The new array holds the **same numbers in the opposite order**. Nothing is added, nothing is removed.
- Repeats stay. If two people hold `52`, the answer shows `52` twice.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> reverseQueue(const vector<int>& a) {
    int n = a.size();
    vector<int> r(n);
    // fill r: the last token first, the first token last
    return r;
}
```

We don't know the loop yet. But we know what goes in (the array `a`), what comes out (a new array `r` of size `n`), and that `r` starts full of zeros.

### Questions about the queue

- Can the queue be empty? **No**. There is at least 1 person.
- How long can it be? **Up to 10^5 people.**
- Can two tokens be equal? **Yes**.
- Is the queue sorted? **No**. Any order is possible.

### Questions about the tokens

- How big is a token? **From 1 to 10^6.** A 32-bit `int` is enough, because we only copy numbers and never add them.
- Can a token be 0? **No**. This helps us: a `0` in the answer always means a box we forgot to fill.

> **Note:** "Can a value be zero?" looks like a small question. Here the answer gives us a free alarm: the new array starts as all zeros, so any `0` we print is a bug.

### Questions about the output

- One line, `n` numbers, single spaces, no space at the end. The harness does this for us.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
14 3 27 8 41 5   ->  5 41 8 27 3 14
```

**Why this example?** It is a normal queue of six different numbers in no order. We can check each place by eye.

```text
7                ->  7
```

**Why this example?** One person only. The back and the front are the same person, so the answer equals the input. A loop with the wrong stop condition prints nothing useful here.

```text
5 5 5            ->  5 5 5
```

**Why this example?** Every token is equal. The output looks like the input, so we cannot see the order. But we can still see whether every box got filled.

We will use the first example for our hand run. It has six people, which is enough to see the pattern and small enough to keep in our head.

Some observations:

- Box `0` of the answer gets the **last** box of `a`, which is `a[n - 1]`.
- The last box of the answer, box `n - 1`, gets **box `0`** of `a`.
- So we read `a` backwards and write `r` forwards. Two indexes move in opposite directions.

### Brute force

The most direct idea: start a counter at the human number of the last person, `n`, and walk down to `1`. Person number `pos` sits in box `pos - 1`.

```python
pos = n
while pos >= 1:
    picked.append(tokens[pos - 1])
    pos -= 1
```

This is correct. But it mixes two ways of counting, the story numbers `1..n` and the boxes `0..n - 1`, and every `- 1` is a place to slip. Let's count in boxes from the start.

### Optimal

We use the **reverse loop** from the lesson: `i` starts at `n - 1`, the last box, and goes down to `0`, the first box. A second index `j` starts at `0` and goes up by one each step. Each step copies one token: `r[j] = a[i]`.

```python
def reverse_queue(a):
    n = len(a)
    r = [0] * n
    j = 0
    for i in range(n - 1, -1, -1):
        r[j] = a[i]
        j += 1
    return r
```

In C++ and Java the loop is `for (int i = n - 1; i >= 0; i--)`. Let's run it by hand on `14 3 27 8 41 5`, where `n = 6`, starting from the first step:

- `i = 5`, `j = 0`: `r[0] = a[5] = 5`.
- `i = 4`, `j = 1`: `r[1] = a[4] = 41`.
- `i = 3`, `j = 2`: `r[2] = a[3] = 8`.
- `i = 2`, `j = 3`: `r[3] = a[2] = 27`.
- `i = 1`, `j = 4`: `r[4] = a[1] = 3`.
- `i = 0`, `j = 5`: `r[5] = a[0] = 14`. Now `i` becomes `-1`, and `i >= 0` is false, so the loop stops.

The answer is `5 41 8 27 3 14`. Notice that `i + j` is always `5`, which is `n - 1`. So we could also write `r[n - 1 - i] = a[i]` without `j`.

A wrong turn worth seeing: many people write the stop condition as `i > 0`. On our example the loop then stops after `i = 1`, so `a[0] = 14` is never copied and `r[5]` stays `0`. The output becomes `5 41 8 27 3 0`. Another slip is starting at `i = n`: there is no box `6` in an array of size `6`. **Lesson: a reverse loop starts at `n - 1` and runs while `i >= 0`. Check both ends of every loop by hand.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `i` start at `n - 1`, not at `n`? Yes.
- Does the loop run while `i >= 0`, so box `0` is copied? Yes.
- Does `j` grow by one in **every** step? Yes, right after the copy.
- Do we return the new array `r`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box of `a` is read and which box of `r` is filled.

[[visual:reverse-queue-dry-run]]

### What is the time complexity?

The loop runs once per person and each step is one copy, so the time complexity is `O(n)`. Reading and printing are also `O(n)`.

### What is the space complexity?

`O(n)` extra for the new array `r`. The question asks for a new array, so we cannot do better here.

### Interesting observations

- Two indexes can walk the same loop in opposite directions. `i` goes down, `j` goes up, and `i + j` stays `n - 1`.
- The zeros in a fresh array act as an alarm. A `0` in the output points at a box that was never filled.
- We did not reverse `a` itself. We left the input as it was and built a new array.

### Common mistakes

- Stopping at `i > 0`, which misses the first person.
- Starting at `i = n`, which reads a box that does not exist. Java stops with `ArrayIndexOutOfBoundsException`; C++ quietly reads garbage.
- Swapping `a[i]` with `a[n - 1 - i]` for **every** `i`. The second half of the loop swaps each pair back, and the queue comes out unchanged.

### Edge cases our tests check

A queue of 1 person, 2 people, every token equal, a queue that reads the same both ways, the largest token `1000000`, and long queues of `100000` people.

### Interview follow-ups

- "Can you reverse the array in place, with no new array?" Swap `a[i]` with `a[n - 1 - i]`, but only while `i < n - 1 - i`, which is the first half.
- "Print only the last `k` people, back to front." The same reverse loop, stopped after `k` steps.

**Reflection links a new idea to an old one: a reverse loop is the normal loop read from the other end, and both ends need the same care.**
