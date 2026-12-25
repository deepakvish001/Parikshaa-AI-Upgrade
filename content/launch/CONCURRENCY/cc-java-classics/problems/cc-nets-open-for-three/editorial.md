## Problem

**How do players who arrive one by one wait until two batters and one bowler of their own group are there?**

```text
Input     Output
4         wait
B B W B   wait
          in 1:1 2:1 3:1
          wait
          left 1
```

In sample 1 the first two batters cannot go alone. The bowler completes group 1, so three players leave together. The fourth player begins group 2 and waits.

## Understand The Problem

- A group needs both kinds: many batters alone open nothing.
- Arrival order decides the group, not the order in which threads wake up.

> **Note:** A player never changes his group once he has arrived.

## Coming Up With The Solution

### Example 1: a late bowler

Batters 1, 2 and 3 arrive. Their groups are 1, 1 and 2. A bowler arrives: batters are 3 and bowlers 1, so `min(3 / 2, 1)` is 1 group. Batters 1 and 2 see that 1 is not below their group and leave. Batter 3 has group 2, sees 1 and sleeps again.

**Why this example?** The third batter is woken too and must not slip in.

### Brute force

Each thread could spin and ask whether enough players are present, then subtract them. Two threads may subtract the same players, and the spinning wastes the processor.

### Optimal

Never take anything back; only count arrivals. A batter's group is `batters / 2 + 1` using the count before him, and a bowler's group is the number of bowlers including him. The number of complete groups is `min(batters / 2, bowlers)`. After registering, a thread wakes all others, then loops with `wait()` while the complete groups are fewer than its own group. Because the condition belongs to each thread, waking everybody is safe.

## Writing The Solution

Make one `NetGate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(1).

Common mistake: Waking with `notify()`. A group has two other members waiting, so one of them stays asleep for ever.

**When the group number is fixed on arrival, the waiting condition becomes one comparison.**
