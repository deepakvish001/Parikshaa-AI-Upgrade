## Problem

**Lock an account after any number of wrong tries, for any time, and tell how long the lock lasts.**

```text
Input             Output
8                 wrong
guard asha 2 10   wrong
wrong asha 5      locked
wrong asha 8      6
wrong asha 12     0
left asha 12      in
left asha 18      wrong
right asha 18
wrong asha 20
```

Two wrong tries lock `asha` from second 8 to second 18. At 12 there are 6 seconds left, and at 18 the right password gets in.

## Understand The Problem

- A try during the lock changes nothing.
- A right password clears the count, but never opens a lock.
- The count starts from 0 after a lock.

> **Note:** A flag is worth keeping only when nothing else can answer its question.

## Coming Up With The Solution

### Example 1: limit 3, wait 5

Wrong tries at 1, 2 and 4 give the counts 1, 2 and 3. At 4 the lock end becomes 9 and the count goes back to 0. A try at 8 is before 9, so it is `locked`. At 9 a wrong try gives the count 1.

**Why this example?** It passes through the whole life of a lock with only two numbers.

### Brute force

Keep a flag for each wrong try and more for the lock. A limit of 20 would need 20 flags. And each flag must be switched back at the right moment, or two of them tell different stories.

### Optimal

Keep the count and `lockedUntil`. The guard is locked when `now` is before that second, so nothing has to be switched off when the time is over. `secondsLeft` is one subtraction, and `tryLogin` uses it too: the rule about time is written once. This shape is right because every other question is worked out from these two facts, and they can never disagree.

```text
  LoginGuard
  ---------------------------------
  limit, wait          (never change)
  wrongTries           (a count)
  lockedUntil          (a second)
  ---------------------------------
  tryLogin(right, now)
  secondsLeft(now)
```

## Writing The Solution

Make one `LoginGuard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a try and the extra space is O(1).

Common mistake: Keeping the count after the lock starts. Then the first wrong try after the wait locks the account again.

**Store the fewest facts, and work out the rest when you are asked.**
