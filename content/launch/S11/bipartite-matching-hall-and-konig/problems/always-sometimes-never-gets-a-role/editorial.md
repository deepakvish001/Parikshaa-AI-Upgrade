## Problem

**Say for every actor and role whether it is used always, sometimes or never by the casts that fill the most roles.**

```text
Input   Output
4 3 4   SSAN
1 1     ASS
2 1
3 2
3 3
```

Two roles is the most. Actors 1 and 2 want the same role, so each is sometimes out. Actor 3 is always in, and actor 4 has nothing to play.

## Understand The Problem

- A full casting is a maximum matching.
- `A` means no full casting leaves it out.
- `N` happens only when there is no pair at all, because any pair can be forced into some full casting.

> **Note:** The casting that your code finds is just one of many, so being in it proves nothing.

## Coming Up With The Solution

### Example 1: a chain of swaps

Actors 1, 2 and 3 and roles 1 and 2. Actor 1 plays role 1, actor 2 plays role 2, actor 3 can play only role 1. Give role 1 to actor 3: actor 1 is out, unless actor 1 can also play role 2, when actor 2 is out instead.

**Why this example?** It shows that one left-out actor can free actors far away from him.

### Brute force

Listing every casting is exponential, and even removing one actor and matching again for each of 4000 vertices is far too slow.

### Optimal

Find one maximum matching. Start from the unmatched actors. Go to a role they can play, then to the actor who holds it. Handing the role over keeps the size, so every actor reached can be left out. An actor who can be left out is always reached this way. Run the same search from the unmatched roles. One search for each side is enough.

## Writing The Solution

Read the input, call `castingChances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:always-sometimes-never-gets-a-run]]

The time complexity is O((n + m) · k) and the extra space is O(n + m + k).

Common mistake: searching only from the actors and reading the roles it passes as unsure. Those roles are in fact always filled.

**One matching, then two alternating searches.**
