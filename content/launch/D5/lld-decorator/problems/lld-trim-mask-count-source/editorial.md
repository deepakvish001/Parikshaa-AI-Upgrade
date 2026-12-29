## Problem

**Give a source of texts three new duties, each in a class of its own.**

```text
Input                  Output
7                      ****5432
put phone 9876543210   -
trim 8                 2:8
mask 4
count
read phone
read home
counts
```

The read goes in through the counter, the mask and the trim to the shelf. The text comes out again, cut to 8 characters, then with four of them hidden, and is counted at last.

## Understand The Problem

- A counter counts what passes at its own place in the stack. Outside a trim it sees the short text, inside it the long one.
- `Masked` works on the characters that it gets; it does not know what was cut before.
- An unknown key is a normal read with an empty text.

> **Note:** The work happens on the way back, so the innermost wrapper changes the text first.

## Coming Up With The Solution

### Example 1: the last digits of a card

The text is `55667788`. With `mask 2` inside and `trim 7` outside, `******88` becomes `******8`. With the two the other way round, `5566778` becomes `*****78`.

**Why this example?** The same two wrappers give two answers, so each may only do its own step.

### Brute force

One class with a limit, a number of kept characters and a counter. It has one fixed order, and a second counter in another place cannot be had at all.

### Optimal

Three classes that hold a `Source` and are one. Each reads the inner source once and changes or measures the answer. The state of a counter lives in the object, so every counter is separate.

```text
                  «interface»
                    Source <-------------------+
                   read(key)                   |
     ^        ^         ^        ^        ^    | inner (1)
     |        |         |        |        |    |
   Shelf   Trimmed   Masked   Counted  Flipped |
              |         |    reads()      |    |
              |         |    letters()    |    |
              +---------+--------+--------+----+
  Shelf and Flipped belong to the program
```

## Writing The Solution

Make one `Counted`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) for a read, w wrappers and the extra space is O(1) for a wrapper.

Common mistake: Reading the inner source again because the length was needed first. The text is right, but the shelf works twice, and with ten wrappers a thousand times.

**One question from outside is one question to the inside.**
