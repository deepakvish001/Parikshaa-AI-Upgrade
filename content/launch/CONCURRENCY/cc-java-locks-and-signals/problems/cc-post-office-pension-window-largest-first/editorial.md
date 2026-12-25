## Problem

**How do many threads, each waiting for a different thing, share one monitor correctly?**

```text
Input   Output
100 3   paid 1 waiting 0
W 30    paid none waiting 0
D 10    paid 2 waiting 0
W 50
```

Nobody can be paid until the van brings 80. Then customer 2 takes 70, and after the next van customers 1 and 3 are paid.

## Understand The Problem

- Every customer has an own condition: the rule must pick exactly that one.
- One change can make another customer the next one to be paid.
- A wake-up is only a signal to look again.

> **Note:** `notifyAll` cannot aim at one thread, so every waiter must be able to decide for itself.

## Coming Up With The Solution

### Example 1: a small customer passes a big one

The drawer has 0. Customers ask 25 and 8. A van brings 10. Both wake: the pick is 8, since 25 does not fit. The customer of 25 sleeps again. The customer of 8 pays itself and calls `notifyAll`, leaving 2.

**Why this example?** the two threads wait for different things on the same monitor.

### Brute force

Spinning on the drawer without sleeping keeps the processor busy and lets whoever runs first take the money, so the payment rule is lost.

### Optimal

Keep all waiting customers in a list. A `pick` method returns the one the rule chooses for the present cash. Each thread adds itself, loops with `while (pick() != me) wait();`, then removes itself, takes the money, records it and calls `notifyAll`. A deposit also calls `notifyAll`. Since `pick` returns one entry, exactly one thread passes at a time, whatever order the threads wake in.

## Writing The Solution

Make one `Window`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) for each wake and the extra space is O(q).

Common mistake: using `if` instead of `while`, or calling `notify`, which may wake a customer who still cannot be paid and leave the right one asleep.

**Wait in a loop, and wake everyone when the waiters wait for different things.**
