## Problem

**Which class hands out tokens, calls them in order and lets people leave, fast enough for many requests?**

```text
Input   Output
2 7     1
1       2
1       -1
1       OK
3 1     3
1       2
2       1
4
```

In sample 1 the machine is full after two takes. Token 1 cancels, so one place is free, and the new person gets 3. The call then returns 2, and one person is left waiting.

## Understand The Problem

- A refused take does not use up a number.
- Cancelled and called tokens are both simply "not waiting".

> **Note:** the number of people waiting and the highest number given are different things, so store both.

## Coming Up With The Solution

### Example 1: leaving from the middle

Take tokens 1, 2 and 3, then token 2 leaves. The states are waiting, gone, waiting and the count is 2. A call takes 1. The next call starts at 2, sees that it is gone, moves to 3 and returns it. The front mark never goes back.

**Why this example?** each number is stepped over at most once in the whole run.

### Brute force

On every call, look from number 1 upwards for the first token still waiting. After tens of thousands of tokens each call walks through all the old ones, which is too slow.

### Optimal

Keep a `vector` of states indexed by token number, so a new token is its size before the push. Keep the waiting count for the limit. For `callNext`, move the front mark forward past tokens that are gone. It only ever moves forward, so all calls together cost as much as the number of tokens. `cancel` just clears a state, after checking the number is valid.

## Writing The Solution

Make one `TokenMachine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: checking the limit against the range of numbers, which still counts people who left.

**Design the state first; then each method is only a few lines.**
