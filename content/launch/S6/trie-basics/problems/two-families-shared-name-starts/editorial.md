## Problem

**Add up the shared first letters over all pairs from the two families.**

```text
Input   Output
3 4     12
anu
anil
bina
ani
bittu
anu
chotu
```

The four groom names bring 5, 2, 5 and 0 points against `anu`, `anil` and `bina`, which makes 12.

## Understand The Problem

- A pair's points are the length of the common start, not the number of equal letters anywhere.
- Every person counts, even with a repeated name.
- The total can pass the limit of a 32-bit number.

> **Note:** A pair that shares `k` first letters passes through `k` common nodes of a trie. So it gets 1 point at each of them.

## Coming Up With The Solution

### Example 1: two names on one side and two on the other

Bride names are `tina` and `titu`, groom names `tim` and `ria`. The nodes `t` and `ti` are passed by 2 bride names each. `tim` collects 2 at `t` and 2 at `ti`, and no bride has `tim`, so it gives 4. `ria` gives 0. The total is 4.

**Why this example?** It shows that the points can be added level by level, without pairing names.

### Brute force

Compare all pairs letter by letter. With 30000 names on each side that is 900 million pairs, too slow.

### Optimal

Insert the bride names into a trie and count on every node how many pass it. For each groom name walk down, adding the count of each node reached, until a letter is missing. The sum of these is the answer. Only one walk per name is needed.

## Writing The Solution

Read the input, call `sharedLetters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-families-shared-name-start-run]]

The time complexity is O(total letters) and the extra space is O(total letters).

Common mistake: using a 32-bit integer for the total. With long equal names it goes far past 2 billion.

**Turn "for every pair" into "for every trie node, how many pass it".**
