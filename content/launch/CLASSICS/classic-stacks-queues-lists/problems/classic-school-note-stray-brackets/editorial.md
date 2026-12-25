## Problem

**Remove the brackets that have no partner and print the count and the rest.**

```text
Input      Output
a)b(c)d(   2
           ab(c)d
```

The `)` at place 1 has nothing before it, and the `(` at the end has nothing after it, so 2 brackets go and `ab(c)d` stays.

## Understand The Problem

- A `(` can only pair with a `)` that comes after it.
- Letters do not matter for pairing and are never removed.
- If nothing is left, print `-`.

> **Note:** Each lonely bracket forces at least one removal, so removing exactly the lonely ones is the fewest possible.

## Coming Up With The Solution

### Example 1: one lonely opener at the front

Take `((a)`. The first `(` waits, the second waits too. The `)` takes the second one, the nearest. The first stays in the stack and is removed, so the answer is 1 and `(a)`.

**Why this example?** It shows that the leftover opener is not always the last one typed.

### Brute force

Keep searching the note for a `(` followed by a `)` with no unpaired bracket between them, pair them and start again. Each search reads the whole note, so 100000 characters can need billions of steps.

### Optimal

Read once. Push the position of every `(`. On a `)`, pop if the stack is not empty, else mark this `)`. At the end mark every position still in the stack. Build the answer from the unmarked characters.

## Writing The Solution

Read the input, call `cleanNote`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-school-note-stray-brac-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Counting the extra openers and then removing that many from the end. The count is right but the text is wrong.

**Store positions, not just a count, when you must say which bracket goes.**
