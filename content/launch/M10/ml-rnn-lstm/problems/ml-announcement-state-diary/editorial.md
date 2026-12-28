## Problem

**Find the state of the network after every word of every announcement.**

```text
Input     Output
1         0.761594
1 3 1 1   0.363399
1.0       0.179726
0.0
0.0
0.0
1.0
0.5
0.0
```

The first word gives 0.761594; after it only the old state is left, halved and pressed by tanh each time.

## Understand The Problem

- The axes of `X` and of the answer are announcement, time, number.
- Every announcement starts from its own row of `h0`.
- The answer has `T` states, because `h0` is not in it.

> **Note:** The network does not grow with the sentence. Three words or three hundred, the same `W`, `U` and `b` are used again.

## Coming Up With The Solution

### Example 1: two steps by hand

One number a state, `W` = 1, `U` = -1, no bias, `h0` = 0. Words 0.5 and 0.5. The first state is tanh(0.5) = 0.4621. The second is tanh(0.5 - 0.4621) = 0.0379. The same word leaves two different states.

**Why this example?** It shows that the state depends on the past and not only on the present word.

### Brute force

Follow one announcement at a time and compute each number with loops. Correct, but Python then runs `n` times `T` steps by itself.

### Optimal

The states of one time need the states of the time before, so the loop over time must stay. Inside it, `X[:, t]` holds the words of all announcements, and one line updates all states. Store the new state on the middle axis, at place `t`.

## Writing The Solution

Read the input, call `state_diary`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n T k (d + k)) and the extra space is O(n T k).

Common mistake: Storing the state before it is updated. The diary then begins with `h0` and the last state is lost.

**Loop over time, never over the batch, and keep each state as you go.**
