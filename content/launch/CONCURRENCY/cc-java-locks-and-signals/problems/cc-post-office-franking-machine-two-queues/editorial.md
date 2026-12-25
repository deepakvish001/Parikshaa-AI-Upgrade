## Problem

**How can one machine serve two queues with priority, without leaving the weaker queue waiting for ever?**

```text
Input   Output
2 4     S 0 0
S       S 0 1
O       O 0 0
D       - 0 0
D
```

With `k` equal to 1 the first `D` picks speed post while an ordinary waits, so the second picks ordinary.

## Understand The Problem

- `S`, `O` or `-` shows who holds the machine.
- The two numbers are the sleepers on your two conditions.
- A speed post choice counts only if an ordinary person was waiting.

> **Note:** between `leave` and the wake-up the machine is already taken.

## Coming Up With The Solution

### Example 1: speed post with nobody behind

Let `k` be 2. Three speed post people and nobody ordinary: the choices do not count. An ordinary person arrives. Now two more speed post choices are counted, and the third choice goes to the ordinary person.

**Why this example?** the limit protects only those who are really waiting.

### Brute force

One condition with `signalAll` wakes every sleeper on each leave; all but one go back to sleep, and each must work out the rule by itself.

### Optimal

Give each kind its own condition and count. `enter` takes a free machine at once, else raises its count and awaits its granted flag in a `while`. `leave` picks the kind: speed unless it has no waiter or both wait and the count reached `k`. It lowers the count, sets the flag and calls `signal` on that condition only. The machine stays busy, so a newcomer cannot slip in before the chosen thread runs. If nobody waits, it becomes free.

## Writing The Solution

Make one `Franker`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per request and the extra space is O(1).

Common mistake: setting the machine free and signalling, which lets a newcomer take it first; or counting every speed post choice.

**Decide who is next inside `leave`, and signal the queue of that kind.**
