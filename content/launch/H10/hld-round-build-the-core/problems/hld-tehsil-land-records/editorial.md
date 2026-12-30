## Problem

**Read and save documents on several homes so that no confirmed text is ever lost, whatever node dies.**

```text
Input             Output
12                a saved 1
4 3               a unsure 2
save asha a old   0 alive
after 1           1 dead a=2
die 2             2 dead a=1
save asha a new   3 alive a=2
look              a unavailable
back 1            a 2 new
die 3             0 alive
read ravi a       1 alive a=2
back 2            2 alive a=2
read ravi a       3 dead a=2
look
```

The save of `new` is confirmed by node 3 alone, though node 1 kept it too. Later the read meets version 2 at node 1, puts it on node 2 as well, and only then shows it.

## Understand The Problem

- `unsure` is an honest answer: the text may win later or may never be seen again.
- A node that comes back does not know what it missed. The version tells the reader.
- A delete is a text like any other. Without its own version, a node that slept would bring the document back.

> **Note:** `last` protects against two clerks, versions against dead nodes. They are two problems with one number.

## Coming Up With The Solution

### Example 1: two texts with one number

The homes hold version 4. A save puts `X` on node A only, then A dies. Another clerk finds 4 on B and C and saves `Y` there. With "found plus 1" both are version 5. When A comes back, the reader sees 5 and 5 with different texts and cannot choose.

**Why this example?** From one counter, `X` is 5 and `Y` is 6. The confirmed one wins, and A is repaired.

### Brute force

Keep a journal of all copies ever kept and search it for each question. With 3000 lines a single read goes through thousands of old entries.

### Optimal

One method gives the homes, one puts to a list of homes and counts the confirmations. `read` collects answers, picks the largest version, repairs those behind and compares the count with most. `save` is that read, the check of `last`, the next number and one more round of puts.

## Writing The Solution

Make one `Records`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(copies) per call and the extra space is O(documents · copies).

Common mistake: Showing the newest text at once and skipping the count. A text on one node only is shown today, that node dies, and tomorrow's reader sees the older text: the record has gone back in time.

**Do not show or confirm anything that most homes do not hold.**
