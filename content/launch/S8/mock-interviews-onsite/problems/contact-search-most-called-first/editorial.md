## Problem

**Keep call counts and answer which contact to suggest for each prefix.**

```text
Input    Output
6        rani ravi -
C ravi
C rani
F ra
C ravi
F ra
F s
```

rani wins a tie on dictionary order, then ravi leads with 2 calls, and s matches nobody.

## Understand The Problem

- A `C` event changes a count; an `F` event only reads.
- The best is by calls first and by name second.
- A word can be a full name and a prefix of a longer one.

> **Note:** In a design round, ask which event is frequent. Typing happens at every letter, so searching must be cheap.

## Coming Up With The Solution

### Example 1: one update along a path

Contacts mona has 3 calls and mohan has 2. A call to mohan makes it 3. On the prefixes m and mo the two are now tied, and mohan comes first, so it takes over. On mon nothing changes.

**Why this example?** It shows that only the called name's own prefixes can change.

### Brute force

Keep a dictionary and scan all names for each search. With 25000 contacts and 25000 searches that is over 600 million comparisons.

### Optimal

Give each prefix a slot with its best name. Counts never fall, so a name that was not best cannot become best unless it is the one being called. On a call, raise its count, then walk its prefixes, at most 10, and replace the stored name if the called one ranks higher. A search looks up one prefix.

## Writing The Solution

Read the input, call `contactSearch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:contact-search-most-called-fir-run]]

The time complexity is O(q · L), L = 10 and the extra space is O(q · L).

Common mistake: updating the best only when the count is strictly larger, which breaks the tie rule.

**When scores only rise, keep the winner ready at every prefix.**
