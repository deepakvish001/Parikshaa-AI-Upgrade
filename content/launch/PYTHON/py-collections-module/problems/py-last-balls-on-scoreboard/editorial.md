## Problem

**How do you keep a board that always holds only the newest `k` balls?**

```text
Input   Output
3 6     5: 4 1
B 4     9: 1 2 6
B 1
S
B 2
B 6
S
```

After `4` and `1` the board shows both, total 5. Then `2` fills it, and `6` pushes the oldest ball, `4`, off. The total is 1 + 2 + 6 = 9.

## Understand The Problem

- `R` empties the board but its size stays `k`.
- `k` can be `0`, and then every show prints `0: -`.

> **Note:** the total is only of the balls still on the board.

## Coming Up With The Solution

### Example 1: a board of two balls

Take `k = 2` and balls 5, 1, 3. After 5 the board is `5`. After 1 it is `5 1`. The board is full now, so adding 3 drops the 5 and leaves `1 3`. A show prints `4: 1 3`. After a reset the board is empty again, and it can still hold two balls.

**Why this example?** the third ball shows that the oldest one leaves without any extra line of code.

### Brute force

Keep every ball of the match in a list and pick the last `k` at each show. It is right, but the list grows for the whole match, and the slice `balls[-k:]` gives the whole list when `k` is zero.

### Optimal

A `deque` made with `maxlen=k` never holds more than `k` items. Appending to a full one throws away the item at the other end, which is the oldest. `add` is one append, `reset` is `clear`, which keeps the limit, and `show` sums and joins at most `k` numbers. A `maxlen` of zero simply stores nothing.

## Writing The Solution

Make one `Scoreboard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: making a new `deque()` in `reset` and forgetting the `maxlen`, so that the board grows after the first reset.

**When only the newest few matter, give the deque a `maxlen` and let it do the removing.**
