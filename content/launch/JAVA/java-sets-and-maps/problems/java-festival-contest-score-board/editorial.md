## Problem

**How can the board find the best score and the next higher score while totals keep moving?**

```text
Input         Output
7             10 2 zoya
add zoya 10   zoya 10
add amit 10   none
add kiran 4
top
above kiran
add zoya 0
above amit
```

Zoya and Amit both have 10, Zoya from earlier, so `top` says `10 2 zoya`. Kiran has 4 and the next score up is 10. Adding 0 to Zoya moves nothing.

## Understand The Problem

- The order inside a score is the order of arriving at it, not of joining the board.
- A player who leaves a score and returns goes to the back.

> **Note:** `above` needs a strictly higher score, so the player's own group never answers.

## Coming Up With The Solution

### Example 1: falling back onto a score

P and Q get 8 each. P gets 2 more, then loses 2. Q has stayed at 8 all along, P has just arrived, so `top` is `8 2 Q`.

**Why this example?** P joined the board first but no longer stands first.

### Brute force

Store each total with the time it was reached and search all players at every question. With `60000` events this reaches `900` million steps.

### Optimal

Two maps work together. `total` gives a player's score at once. `byScore`, a `TreeMap`, gives for each score a `LinkedHashSet`, which keeps arrival order and removes a name quickly. A change takes the name out of the old set and appends it to the new one. An empty set is deleted, so `lastEntry` and `higherEntry` only meet real scores. Adding 0 to a known player returns early.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: leaving empty sets in the map; the best score then has nobody in it.

**When a map holds groups, throw away a group as soon as it is empty.**
