## Problem

**Ask an inbox three kinds of questions while the message classes stay as they are.**

```text
Input                  Output
7                      1 3
text asha 2 bus exam   asha john meena ravi
voice ravi 12          asha:bus+exam ravi:[12s] meena:exam john>ravi:[12s]
text meena 1 exam
forward john 2
search exam
people
export
```

The word stands in messages 1 and 3. The forward holds a voice, so it is no hit, and its line shows sender, sign and inner line.

## Understand The Problem

- The message classes never learn what search or export is.
- A forward does not pass the visitor on, because the questions differ: a count stays outside, a search goes in.
- The inner message is a part of the forward and has no place of its own.

> **Note:** A visitor may use another visitor of its own class as a helper.

## Coming Up With The Solution

### Example 1: three messages in a class group

Place 1 is a voice. Place 2 is a forward of a forward of `hi`. For `hi`, the search makes a helper, the helper makes one more, and that one finds the text. Each helper reports yes, and place 2 is noted once. Place 3 is a text without `hi`.

**Why this example?** The depth is two, yet the outer search moves on by one place.

### Brute force

Loop over the messages and ask for each class. Inside a forward the same questions are needed again, and once more inside the next one. Three questions make three such ladders.

### Optimal

One class for each question, one method for each kind. `accept` finds the method without a class check. For a forward, a fresh visitor goes into `inner`, and its answer becomes one place or one line. The fresh object keeps its own counters, so nothing mixes.

```text
 Inbox ---0..*---> «interface» Message      «interface» MessageVisitor
 add, visit          accept(visitor) -----> visitText, visitVoice,
                      ^     ^     ^         visitForward
                      |     |     |            ^      ^      ^     ^
                   Text   Voice  Forward       |      |      |     |
                                   |         Count Search Export People
                                 inner                      (the program's)
                                   v
                                Message
```

## Writing The Solution

Make one `Inbox`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a question and the extra space is O(n).

Common mistake: Sending the same visitor into `inner`. Its place counter moves on, and every later answer is shifted. It is fine for `PeopleVisitor`, which only collects.

**Let the visitor choose the way in, and give the inside its own counters.**
