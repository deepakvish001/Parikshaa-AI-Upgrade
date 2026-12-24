## Problem

**Add up, for every code, the shortest start that no other code has.**

```text
Input   Output
4       9
del
aix
dxb
ai
```

ai needs both letters and is still the start of aix, so 2 letters. aix needs 3. del and dxb part at the second letter, so 2 each. Total 9.

## Understand The Problem

- A start means the first few letters of a code.
- When the whole code begins another code, the answer for it is its full length.
- We add one number per flight, not one per different start.

> **Note:** Codes are different, so a longer code can contain a shorter one only at its start, never be equal to it.

## Coming Up With The Solution

### Example 1: three codes with a shared beginning

Take car, cart and cup. Sorted, car and cart share 3 letters, and cart and cup share 1. car can use only 3 letters. cart needs 4. cup needs 2. The total is 9.

**Why this example?** One code sits fully inside another, so the length limit matters.

### Brute force

For each code try every length and compare with all other codes. With 50000 codes that is billions of checks.

### Optimal

After sorting, codes with a common start sit together. So the code sharing the longest start with `codes[i]` is the one just before or just after. Find the shared length of each adjacent pair once. Then the flight needs `max(left, right) + 1` letters, capped at its own length. A trie that counts how many codes pass each node gives the same answer.

## Writing The Solution

Read the input, call `lettersSpoken`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flight-code-shortest-announcem-run]]

The time complexity is O(S · log n), S is the total number of letters and the extra space is O(S).

Common mistake: looking only at the next code, or forgetting to cap the answer at the code's length.

**Sorted neighbours share the longest starts.**
