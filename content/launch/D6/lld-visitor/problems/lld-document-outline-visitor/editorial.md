## Problem

**Walk a document in one place only, and let any number of visitors listen.**

```text
Input         Output
10            1:trip 1.1:food 1.2:bus
doc trip      trip=42 food=12 bus=0
para 30       <trip p30 <food p12 >food <bus @map >bus >trip
open food
para 12
close
open bus
picture map
outline 2
count
trace none
```

The outline numbers `food` and `bus` inside `trip`. The count adds the 12 words of `food` to the 30 of `trip`. The trace is the walk itself.

## Understand The Problem

- `Section` treats every part alike: it calls `accept` and never asks what the part is.
- The answer of `enterSection` decides about the parts, not about `leaveSection`.
- Enter and leave come in pairs, like brackets, so a stack always fits.

> **Note:** The visitor chooses what to do; the tree keeps the order.

## Coming Up With The Solution

### Example 1: an outline of depth 2

Counters begin as [0]. Entering `fest` gives [1] and then [1, 0]. Entering `food` gives [1, 1], line 1.1, and then [1, 1, 0]; the answer is no. Leaving `food` gives [1, 1]. Entering `bus` gives [1, 2], line 1.2.

**Why this example?** It shows that leave must come after a no, or the next line would be 1.1.1.

### Brute force

Put a recursive method for each question into `Section`. Each repeats the same loop, and each new question changes a class that every document uses.

### Optimal

Write the walk once in `accept`, with a call before and after the parts. `Outline` keeps the last number of each open level. `WordCount` keeps the places of the open sections and hands a sum outward on leave. The program's `Trace` runs on the same walk without a change in the tree.

```text
   Node  accept(visitor) ------------> DocVisitor
    ^        ^        ^                enterSection, leaveSection,
    |        |        |                visitParagraph, visitPicture
 Section  Paragraph  Picture             ^          ^         ^
    |                                    |          |         |
    +---0..*---> Node                 Outline   WordCount   Trace
   (its parts, in order)              lines     counts   (the program's)
```

## Writing The Solution

Make one `Section`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a question and the extra space is O(n).

Common mistake: Calling `leaveSection` only after a yes. Visitors that always say yes work, so it stays hidden until one says no and its stack is one level too deep.

**If a visitor hears every enter, it must hear every leave.**
