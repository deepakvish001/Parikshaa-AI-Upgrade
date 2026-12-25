## Problem

**In which order do the labels of a register come out when it is an object?**

```text
Input         Output
4             3:4 12:2 guest:2
add guest 2
add 12 1
add 3 4
add 12 1
```

`guest` was added first, but 3 and 12 are whole numbers, so they come first in numeric order. Room 12 got one roti twice and shows 2.

## Understand The Problem

- The order depends on what the label looks like, not only on when it came.
- A removed label loses its old place.

> **Note:** `007` is a string that is not the normal way of writing seven, so it behaves like a word.

## Coming Up With The Solution

### Example 1: a short evening

Start with `{}`. Add `chef`, then `8`, then `02`, then `4`. The object lists `4`, `8` first, then `chef` and `02` in the order they arrived. Now delete `chef` and add it again: the order becomes `4`, `8`, `02`, `chef`.

**Why this example?** it has both kinds of labels, a leading zero and a label that moves.

### Brute force

Keep an array of labels. On delete, find the label and splice it out; at the end, pull out the normal numbers, sort them and put them first. It works, but the searching costs O(q) each time, and the rule for a normal number is easy to get wrong.

### Optimal

A plain object follows exactly this rule. Use `book[label]` to add, `delete` to remove a key completely, and `Object.entries` to read the pairs in the order the language fixes.

## Writing The Solution

Read the input, call `readRegister`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: thinking that keys always come out in the order they were added.

**Number-like keys jump to the front; `007` does not.**
