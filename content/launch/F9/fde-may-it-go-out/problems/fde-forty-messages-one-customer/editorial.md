## Problem

**Replay the test with drawn customers and count how often the new version still wins.**

```text
Input
1
{"messages": [{"customer": "C-1", "old_ok": false, "new_ok": true}, {"customer": "C-2", "old_ok": false, "new_ok": true}, {"customer": "C-3", "old_ok": true, "new_ok": false}], "rounds": 4, "sure": 90, "seed": 2}

Output
{"gain": 1, "real": false, "won": 3}
```

Two of three customers gained, yet one of the four rounds is lost. 75 percent is short of the 90 that were asked, so the win may be luck.

## Understand The Problem

- The customer is the unit, since messages of one person are right or wrong together.
- Drawing puts back: some come twice, some not at all. That is what makes the rounds differ.
- Customers without a change are drawn too; they are a part of the world.

> **Note:** Write the seed into the report. Then Lalita's own people can run it and get the same number, which convinces more than any argument.

## Coming Up With The Solution

### Example 1: one loud customer

Gains are 6, -1, -1 and 0, in all 4. A round without the loud customer has a sum of 0 or less. With 4 draws out of 4 that happens in about one round of three, so the new version wins far less often than 95 percent.

**Why this example?** The gain of 4 looked good and rests on one person.

### Brute force

Copy the messages of each drawn customer into a new list and score both versions on it. With 300 messages and 1000 rounds this reads the same messages again and again.

### Optimal

The sum is all that a round needs, and each customer always brings the same share to it. So work out one gain for each customer first. A round is then `c` draws and `c` additions. At the end compare in whole numbers.

## Writing The Solution

Read the input, call `by_luck`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + r · c) per case and the extra space is O(c).

Common mistake: Drawing messages. The 40 angry ones then come in nearly every round, about 40 times, and a single person decides the test.

**Count the people who prove it, not the lines they wrote.**
