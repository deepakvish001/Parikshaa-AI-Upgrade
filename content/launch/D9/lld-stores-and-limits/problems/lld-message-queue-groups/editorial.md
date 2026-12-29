## Problem

**Deliver each message to every group, with tries, waiting and giving up counted for each group.**

```text
Input                  Output
9                      yes
new 2 same 5           1
sub orders shop        1 tea
pub orders tea         yes
poll orders shop 1     -
fail orders shop 1 2   1 tea
poll orders shop 6     dead orders shop 1 tea
poll orders shop 7     yes
fail orders shop 1 8   0
pending orders shop
```

The try at 1 fails at 2, and the rule says 5 seconds, so 6 is too early and 7 is right. Two tries were allowed, so the second failure ends in the dead box.

## Understand The Problem

- A message is a fact: id and text. It is the same for all.
- How far a group has come with it is a different thing, and changes all the time.
- In each group a message is waiting, out, or gone.

> **Note:** How long to wait and what to do with dead messages are decisions of the program, handed in from outside.

## Coming Up With The Solution

### Example 1: three messages, and the first one fails

Messages 1, 2 and 3 wait. 1 is read and fails at 0 with 2 seconds to wait. A poll at 1 gives 2. A poll at 2 gives 1 again, before 3.

**Why this example?** The waiting message holds nobody up, and still keeps its place by id.

### Brute force

One list of messages with fields for tries, time and readers. With two groups each field becomes a map, and every method must look through the whole list and remember which part is whose.

### Optimal

One `Line` for each pair of topic and group, with the entries that wait and those that are out. `poll`, `ack` and `fail` only move an entry from one place to another. The `Broker` numbers messages, finds the line and asks the retry rule and the dead box.

```text
   Broker --------> «interface» RetryRule  waitAfter(tries)
   |  |   \-------> «interface» DeadBox    take(topic, group, message)
   |  |
   |  | one for each pair of topic and group
   |  v
   |  Line  ------------> Entry ------------> Message
   |  waiting, out  0..*  tries, readyAt      id, text (never change)
   |                                             ^
   +---------------- publish makes --------------+
```

## Writing The Solution

Make one `Broker`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) for a poll, w messages waiting in that pair and the extra space is O(m · g).

Common mistake: Counting tries on the shared message. With one group all is well. With two, each failure of one group brings the message closer to death in the other.

**What is shared must not change, and what changes must have one owner.**
