## Problem

**How can a class number its passes without gaps and always know how many are still out?**

```text
Input           Output
6               101
issue asha 2    refused
issue ravi 40   102
issue meena 5   ok
back 101        already
back 101        1
out
```

Asha gets `101`. The request for `40` days is refused before anything is counted, so Meena gets `102`. Returning `101` twice lowers the count only once, leaving `1`.

## Understand The Problem

- A refused request prints `refused` and changes nothing at all.
- A pass can be returned only once, but it can be shown at any time.
- The next serial never goes down, while the number of passes out does.

> **Note:** serial numbers and passes out are two different counts.

## Coming Up With The Solution

### Example 1: a refusal in the middle

A request for `0` days is refused, so no number is used. A request for `3` days gives serial `101` and one pass out. Another for `8` days gives `102` and two out. Handing back `102` leaves one out, and the next pass is still `103`, not `102`.

**Why this example?** it shows why one counter cannot do both jobs.

### Brute force

Keep a list of all passes and count the unreturned ones at every `out`. It is correct and slower, and it still needs a flag on every pass.

### Optimal

The constructor is private, so the only door is `issue`, and it checks the days first. The constructor takes the next serial from a static counter, stores it in a `final` field and raises the static count of passes out. The serial, name and days are `final`. Only the flag `returned` can change, and `handBack` lowers the count only when it flips that flag.

## Writing The Solution

Make one `GatePass`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: lowering the count before checking whether the pass was already returned.

**Check first, count second, and count each pass only once.**
