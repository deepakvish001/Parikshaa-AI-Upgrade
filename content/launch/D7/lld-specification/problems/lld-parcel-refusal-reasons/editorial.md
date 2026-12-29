## Problem

**Make rules that return the reasons for a refusal, alone or joined.**

```text
Input                        Output
8                            heavy
most light weight 20 heavy   small
most short length 100 long   -
every bus 2 light short
not big short small
parcel 25 80 500
check bus
check big
check short
```

The weight is over its limit and the length is not, so `bus` has one reason. `big` wants a parcel that `short` refuses, and `short` accepts this one.

## Understand The Problem

- The empty list is the only yes. No second method is needed for it.
- `Every` asks all parts, because the customer wants to hear everything at once.
- Lists cross the border in both directions, and each side may change what is its own.

> **Note:** This is a specification with a richer answer than true or false.

## Coming Up With The Solution

### Example 1: a letter with two faults

A board says `closed`, and a weight rule says `heavy`. `Every` starts with an empty list, adds `closed`, then `heavy`. The board still holds one word.

**Why this example?** Had we added to the list of the board, the board would hold two words, and the next customer with a light letter would be told `heavy`.

### Brute force

Let rules return true or false and write a second function for the text. Now each limit stands in two places, and the message drifts away from the rule.

### Optimal

Return the reasons themselves. The joiners share one step: walk over the parts and add each new word to a fresh list. `OneOf` first looks whether some part had nothing to say. `Not` needs a reason from outside, since a part that accepts has no words.

```text
               «interface»
                  Rule  <--------------------+
           reasons(parcel): words            |
      ^       ^       ^       ^       ^      | parts
      |       |       |       |       |      |
   AtMost   Every   OneOf    Not   Notice    |
  field,      |       |       |  (program's  |
  limit,      +-------+-------+-- board) ----+
  reason       1..*    1..*    1 + reason
```

## Writing The Solution

Make one `Every`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + w) for a check, w words in all and the extra space is O(r + w).

Common mistake: Taking the list of the first part and adding the others to it. The output is right once, and wrong for everyone who shares that part.

**A list that you got is for reading; build your answer in one of your own.**
