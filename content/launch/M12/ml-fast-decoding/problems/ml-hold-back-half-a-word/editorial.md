## Problem

**After each piece send every letter that can no longer be part of a stop string.**

```text
Input          Output
1              3 0 2 0 0
4 1            go_EN
go_ E NE ND!
END
```

`E` waits, `EN` is set free once `ENE` shows that only its last letter can begin `END`, and `END` itself is never sent.

## Understand The Problem

- The stop is fixed by the letter where a stop string is first complete, not by how the text was cut into pieces.
- The held part is as short as possible, but never too short.
- At the end of a text that did not stop, held letters are normal text and must go out.

> **Note:** Chat pages do this all the time: end marks such as `<|end|>` often arrive in two or three tokens.

## Coming Up With The Solution

### Example 1: two stop strings

Stops `ababac` and `ac`, text `xaba`. The endings `a` and `aba` both begin a stop string. Only holding `aba` is safe: send `x`. If `x` comes next, all of `abax` is sent.

**Why this example?** It shows why the longest ending counts: holding only `a` would show `ab`, and `bac` may follow.

### Brute force

Keep all the text and test every ending after every letter. With 300,000 letters that is billions of steps.

### Optimal

Letters already sent can never matter again, so keep only the held part, at most 19 letters. Join it with the piece. Find each stop string and take the one that ends first, the longer one on a tie. If there is none, try endings from the longest down and look each up in a set of beginnings.

## Writing The Solution

Read the input, call `send_safely`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((L + n * w) * m), w the longest stop string and the extra space is O(L).

Common mistake: Taking the stop string that starts first. A shorter one inside it may be complete earlier, and in a stream it has already ended the text.

**Hold what may still become the end, send everything else at once.**
