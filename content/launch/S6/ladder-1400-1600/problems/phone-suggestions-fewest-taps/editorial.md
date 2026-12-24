## Problem

**For each friend find the cheapest number of taps to call them using the suggestion list.**

```text
Input    Output
4        4 2 3 4
aman 5
amit 9
amar 7
amol 1
```

With one letter the list is amit, amar, aman, so they cost 2, 3 and 4. amol is fourth until the text is amo, where it is first, so 3 + 1 = 4.

## Understand The Problem

- The list depends only on the typed text and the ranks.
- A later place costs more taps, so an extra letter can be cheaper.
- Typing the full name and calling costs the length plus 1.

> **Note:** A friend's rank never changes while you type, only who else shares the prefix.

## Coming Up With The Solution

### Example 1: picking early is not always best

Say mina has 1 call and two others starting with m have more. After m, mina is in place 3: cost 4. After mi, it is alone, in place 1: cost 3. The longer prefix wins.

**Why this example?** It shows that we must try every prefix length, not stop at the first one.

### Brute force

For each friend and each prefix, scan all friends to count who is above. With 20000 friends that is billions of checks.

### Optimal

Sort friends by calls, then name. Take them in that order and walk each name letter by letter through a trie or a map of prefixes, adding 1 to each counter. The counter value right after adding is exactly the friend's place for that prefix, since only better friends came earlier. If it is at most 3, try `length + place`. Also compare with the length plus 1.

## Writing The Solution

Read the input, call `fewestTaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phone-suggestions-fewest-taps-run]]

The time complexity is O(n log n + S), S is the total number of letters and the extra space is O(S).

Common mistake: stopping at the first prefix that shows the name, or breaking ties by input order.

**Insert in rank order and the counter is the place.**
