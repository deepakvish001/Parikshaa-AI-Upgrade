## Problem

**Rebuild the queue of tokens 1 to `n` from the XOR of every two neighbours.**

```text
Input     Output
5         3 1 4 5 2
2 5 1 7
```

The queue 3 1 4 5 2 uses each token from 1 to 5 once, and its neighbours give exactly the marks 2, 5, 1 and 7.

## Understand The Problem

- `marks[k]` belongs to the students at places `k` and `k + 1`.
- Every number from 1 to `n` is in the queue exactly once.
- `n` is odd, so the number of marks is even.

> **Note:** Once the first token is known, every other token follows, because `x XOR (x XOR y) = y`.

## Coming Up With The Solution

### Example 1: five students

Let the marks be 6, 7, 5, 3. The XOR of 1 to 5 is 1. The marks at places 1 and 3 are 7 and 3; they cover students 2 and 3, and students 4 and 5. So the first token is `1 XOR 7 XOR 3 = 5`. Then come `5 XOR 6 = 3`, `3 XOR 7 = 4`, `4 XOR 5 = 1` and `1 XOR 3 = 2`.

**Why this example?** It shows that the two used marks cover everyone but the first student.

### Brute force

Try each token for the first place and build the queue, then check that it uses 1 to `n` once. Each try costs a whole queue, so with 100000 students this is billions of steps.

### Optimal

The XOR of the whole queue is the XOR of 1 to `n`. Since `n` is odd, the students after the first split into pairs of neighbours, and the XOR of each pair is a mark at place 1, 3, 5 and so on. XOR those marks into the XOR of 1 to `n`: everyone after the first cancels, and the first token is left. Then walk along the marks.

## Writing The Solution

Read the input, call `restoreLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-line-from-neighbo-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the marks at places 0, 2, 4. They cover everyone except the last student.

**When XOR hides a list, find one element from a total, and the rest unrolls.**
