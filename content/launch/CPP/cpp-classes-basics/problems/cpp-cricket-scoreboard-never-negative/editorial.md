## Problem

**Which class holds a team total that no change can push below zero?**

```text
Input   Output
4       OK 6
1 6     OK 4
2 4     NO 6
1 -10   OK 0
1 -6    0 4 1 0
```

Team 1 has 6, so taking 10 is refused and counted. Taking 6 leaves exactly 0, which is allowed. Team 2 keeps its own 4.

## Understand The Problem

- `NO` means the total did not move at all.
- Each team is a separate object with its own total and its own refusal count.

> **Note:** reaching zero is allowed; only going below zero is not.

## Coming Up With The Solution

### Example 1: a correction that is too large

A scoreboard gets `+3`, then `-5`, then `-3`. The first gives 3. For `-5` the new total would be `-2`, so it is refused: the total stays 3 and the refusal count becomes 1. For `-3` the new total is 0, so it is accepted.

**Why this example?** it shows both sides of the rule, refusing below zero and allowing zero itself.

### Brute force

Keep a list of every accepted change and add the whole list whenever the total is needed. With 1000 changes that is about half a million additions, fine here but wasteful.

### Optimal

Store `total` and the refusal count as private members. A private helper answers whether `total + delta` is still not negative. `change` asks it first, and only then adds. No code outside the class can reach the total, so the rule cannot be broken. The two objects each hold their own members.

## Writing The Solution

Make one `Scoreboard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: setting the total to zero when a change is too big. The statement says a refused change does nothing.

**Private data plus checking methods makes a rule that holds everywhere.**
