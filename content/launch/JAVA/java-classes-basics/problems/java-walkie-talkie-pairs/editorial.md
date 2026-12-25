## Problem

**How do you keep a partnership true in both directions?**

```text
Input   Output
3 4     2 1
1 1 2   2 1
3 1     3 2
1 2 3   silent
3 1     0 3 2
        0 1 0
```

After 1 and 2 pair, 1 speaks and 2 hears it. When 2 pairs with 3, person 1 must be set free, so 1's next message has no listener. The last lines show 0 for person 1.

## Understand The Problem

- A partner field is a reference to another object of the same class.
- One call to `pair` can change four people.
- Heard messages stay with a person when partners change.

> **Note:** pairing with yourself changes nothing, not even your present partner.

## Coming Up With The Solution

### Example 1: four people, two pairs

Let A be with B and C with D. Now B pairs with C. If only `B.partner` and `C.partner` are written, A still points at B and D still points at C, so A's messages reach someone who is talking to another person. Calling `leave` on B and on C first sets A and D to `null`; then the two new links are safe.

**Why this example?** all four fields that the rule touches appear in it.

### Brute force

Keep a list of pairs outside the objects and delete every pair holding either person before adding the new one. It is correct but must search the list each time.

### Optimal

`leave` sets `partner.partner = null` and then `partner = null`. `pair` returns at once when `other == this`, calls `leave()` and `other.leave()`, then writes both links. A method may write the private field of another object of its own class. `speak` raises the partner's counter. Each call takes constant time.

## Writing The Solution

Make one `Actor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: writing only the two new links and forgetting the people left behind.

**A two-way link is changed on both ends, or it is broken.**
