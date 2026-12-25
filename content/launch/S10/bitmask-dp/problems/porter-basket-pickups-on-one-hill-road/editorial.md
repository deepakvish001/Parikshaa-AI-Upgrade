## Problem

**Order the pick-ups and drops so that the walking time is smallest.**

```text
Input       Output
2 5 0 3 2   28
2 6 3
5 1 2
```

Both loads fit together, since 3 + 2 = 5. Pemba picks both up on the way up, drops the first at 6, and drops the second on the way down.

## Understand The Problem

- A load is picked at `a[i]` and dropped at `b[i]`; its weight counts only in between.
- The time from `x` to `y` is `(y - x) * up` when going up and `(x - y) * down` when going down.
- He may stop anywhere after the last drop.

> **Note:** With `k` at most 8 there are only 16 things to do: 8 pick-ups and 8 drops.

## Coming Up With The Solution

### Example 1: two heavy loads

Let the basket hold 5 kg and two loads weigh 3 kg each, going from 1 to 10 and from 2 to 9. Taking both is not allowed, so one must be dropped before the other is picked.

**Why this example?** The same two loads with 2 kg each could share the walk. The weight limit changes the best order.

### Brute force

Try every order of the 16 actions. Without a tight limit that is about 8 · 10^10 orders.

### Optimal

After some actions, only two facts matter: the condition of every load, and where Pemba is. A load is waiting (0), held (1) or delivered (2), so the conditions form a base-3 number with `3^k` values. Where he is, is the place of his last action. From a state, pick a waiting load if the held weight allows it, or drop a held one. Each move adds 1 to one digit, so the number only grows and a simple increasing loop visits states in a safe order. The answer is the best time where all digits are 2.

## Writing The Solution

Read the input, call `fastestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porter-basket-pickups-on-one-h-run]]

The time complexity is O(k² · 3^k) and the extra space is O(k · 3^k).

Common mistake: carrying one load at a time, or always walking to the nearest useful place. Both miss that a longer first step can save a whole climb.

**Waiting, held, done: three states per item need base 3.**
