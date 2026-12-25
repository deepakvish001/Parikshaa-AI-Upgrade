## Problem

**Answer all bells in order with two peons, at most `L` in a row each, with the fewest steps.**

```text
Input       Output
5 2 1 10    5
2 3 9 4 5
```

Ramu takes rooms 2 and 3 for 2 steps. Shyam takes room 9 for 1 step, which also resets the limit. Ramu takes rooms 4 and 5 for 2 more steps.

## Understand The Problem

- `p` and `q` are the starting places.
- Every bell is answered by one peon, in order.
- A run is a block of bells answered by the same peon.

> **Note:** The idle peon never moves. So he stands in the room of the last bell he answered.

## Coming Up With The Solution

### Example 1: the first switch matters

Take `L = 2`, peons at 0 and 10, and bells at 6, 0, 0. The nearer peon for room 6 is at 10. If he goes (4 steps), the other is already at 0 and answers both later bells for free. Total 4. If the peon at 0 goes first, the total is larger.

**Why this example?** It shows that the first choice must be tried for both peons.

### Brute force

Try both peons for every bell. That is `2^n` plans, impossible for 3000 bells.

### Optimal

After bell `i` one peon is at `rooms[i]`. Let the current run start at bell `s`. The bell before it, `s-1`, was answered by the other peon, so he stands at `rooms[s-1]`. So a state is only `s`, at most `L` of them. Staying with the same peon adds `|rooms[i] - rooms[i-1]|` to every state, so keep one shared shift. Switching starts a new run at `i`: take the best `cost + |idle - rooms[i]|`. Drop states with a run longer than `L`. The two choices for the first bell are two states. Total `O(n · L)`.

## Writing The Solution

Read the input, call `fewestSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-peons-answer-the-bells-run]]

The time complexity is O(n · L) and the extra space is O(n).

Common mistake: keeping the positions of both peons and the run length as a state. That is far too big.

**When one part of the state is forced by the history, store only the moment that forces it.**
