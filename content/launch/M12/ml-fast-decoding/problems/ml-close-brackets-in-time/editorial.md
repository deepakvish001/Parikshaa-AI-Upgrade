## Problem

**Write greedily by score, but only with tokens after which the brackets are right and can still be closed in time.**

```text
Input         Output
1             0 4 2 1
4 5           3 3 1 1
-
( ) ] } [x
9 8 7 6 5 0
5 3 9 9 8 0
9 8 1 7 9 9
5 1 9 9 9 7
```

After `([x` two brackets are open and two steps remain, so both steps must close one, whatever the scores say. That is why the last two counts are 1.

## Understand The Problem

- Characters of a token count in order: `)(` needs an open round bracket first.
- The budget is checked after the token, against the steps that remain then.
- The end token needs an empty stack; it is not part of `vocab`.

> **Note:** If the rule holds at one step, it can hold at the next: the single closer of the top bracket lowers the height by one, just as the steps do. So the writer never gets stuck.

## Coming Up With The Solution

### Example 1: a short text

Three steps, nothing open. `([` leaves 2 open with 2 steps after it: allowed. Now only `]` fits, since anything else clashes or stays too high. Then only `)`. The text is `([])`.

**Why this example?** The height touches the falling line at once, and from there every step is forced.

### Brute force

Add each token to the text and check the whole text again. With 5,000 steps and long texts that is far too many characters.

### Optimal

Only the open brackets matter, so keep them in a stack. Pairs inside a token cancel; what is left is some closers and then some openers, or a clash. Prepare this once. At each step compare the closers with the top of the stack and the new height with the steps left, then take the best score among the tokens that pass.

## Writing The Solution

Read the input, call `write_closed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T * V) and the extra space is O(T + V).

Common mistake: Counting open brackets without their kinds. The height is right, but `(]` slips through.

**The grammar lives in the stack, and the deadline is a ceiling that comes down by one each step.**
