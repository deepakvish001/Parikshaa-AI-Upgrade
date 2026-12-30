## Problem

**Number the messages of each group, send them to the right phones, and know at any time what each member has missed.**

```text
Input                      Output
13                         lift 1
join lift asha               to ravi lift 1 stuck
join lift ravi             lift 1
online ravi                lift 2
post lift asha m1 stuck      to meena lift 2 coming
post lift asha m1 stuck    meena lift=1
join lift meena            ravi lift=1
post lift ravi m1 coming   asha nothing
got ravi lift 1
online meena
unread meena
unread ravi
read asha lift 9
unread asha
```

Message 1 is stored once although it was posted twice. `meena` joins with both marks at 1, so message 2 is her first. `ravi` acknowledged message 1, which moves only his got mark: message 1 stays unread, and his own message 2 does not count.

## Understand The Problem

- The number comes from the group, not from a clock on a phone, so all members see one order.
- A push is a try. Only the phone's `got` proves that it worked.
- The got mark serves the network, the read mark serves the person.

> **Note:** A phone can receive a message twice, once at the post and once at `online`. The number lets it drop the second.

## Coming Up With The Solution

### Example 1: a phone in a lift

`asha` posts 4, 5 and 6 while `ravi` is online in a lift. All three pushes are lost, and the server does not know it. His phone says `online` again with the got mark still at 3, so 4, 5 and 6 are pushed once more, in order.

**Why this example?** If the push itself had moved the mark to 6, these three messages would have been gone for ever.

### Brute force

Copy each message into a mailbox for every member. A group of 40 writes each word 40 times, and a retry or a leaver must be cleaned up in all boxes.

### Optimal

Keep a list for each group; message n stands at place n − 1. A member is a pair of marks, set to the list's length at `join`. `online` walks from the got mark to the end, `unread` from the read mark, both passing over the member's own posts. A dict from group, user and id to number answers retries.

## Writing The Solution

Make one `Chat`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(members) per post, O(missed) per online and unread and the extra space is O(messages + members).

Common mistake: Treating the join as a special case with a stored joining time and extra checks everywhere. A mark that starts at the last number says it all, and joining again sets it anew.

**Store a message once and give each reader a mark.**
