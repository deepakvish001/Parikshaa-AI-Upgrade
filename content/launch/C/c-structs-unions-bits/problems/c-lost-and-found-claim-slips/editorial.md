## Problem

**How do you store a slip that is proved in one of three ways and compare two slips correctly?**

```text
Input   Output
4       ticket 7 0
P 7     token 7 0
T 7     berth S-7 0
B S 7   ticket 7 1
P 7
```

The number 7 appears as a ticket, a token and a seat. They are different kinds, so each counts zero. The second `P 7` matches the first one only.

## Understand The Problem

- Each slip uses exactly one of the three forms.
- Equal numbers of different kinds are not the same claim.

> **Note:** a berth needs two values, so its union member is a small struct.

## Coming Up With The Solution

### Example 1: one number, two meanings

Read `T 4`, then `P 4`, then `T 4`. The first slip has tag token and value 4. The second has tag ticket, so it does not match although the number is 4. The third has tag token and value 4 and matches the first: it prints a count of 1.

**Why this example?** it shows that the tag decides before the value.

### Brute force

Print every slip into a text buffer and compare texts with `strcmp`. It works, but it needs space for all the texts and does formatting work for each pair, and it hides what the data really is.

### Optimal

A union gives the three members the same memory, so only the one written last has a meaning. A struct holds an enum tag next to the union. Each maker sets the tag and the matching member. `printClaim` and `sameClaim` read the tag and then touch only that member. If the tags differ, the answer is 0 before any member is read.

## Writing The Solution

Read the input, call `sameClaim`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(q).

Common mistake: comparing members without looking at the tags, or storing a ten digit ticket number in an `int`.

**A union without a tag is a guess; set the tag and the member together and always read the tag first.**
