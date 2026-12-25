## Problem

**How do you add letters to bags so that no letter already made ever changes its address?**

```text
Input   Output
2 6     3
1 5     -1
1 8     1 2
1 3     0 0 13
2 2 1
3
2 2 1
```

With room for two, the letters 5 and 8 share a bag and 3 opens a new one. Removing 3 empties that bag, so it is thrown away and bag 2 cannot be read. The two letters left add up to 13.

## Understand The Problem

- The sum at the end is read through the pointers the clerks saved.
- A copy or a move of a `Letter` is counted, also of the letter being added.
- An empty bag is not counted.

> **Note:** the new bag is started only when a letter needs it.

## Coming Up With The Solution

### Example 1: a full bag

Take room 3. The first letter starts a bag and reserves three places. The second and third go into those places. The fourth finds the bag full, so a second bag is made with three places of its own, and the first three letters stay where they are.

**Why this example?** the addresses of the first letters are the same before and after the second bag appears.

### Brute force

Call `reserve(size + 1)` before every letter, or reserve nothing. Both let the vector take new blocks and move letters. With one bag of 80000 letters, reserving one more place each time moves about three billion letters.

### Optimal

A vector moves its elements only when the new size passes its capacity. So call `reserve(room)` once when a bag is born, and never put more than `room` letters into it. `emplace_back(stamp)` builds the letter in its place, while `push_back(Letter(stamp))` would move a temporary. The outer vector may grow, but it moves whole inner vectors, which hand over their block and leave every letter where it is. `pop_back` destroys one letter and moves nothing.

## Writing The Solution

Make one `PostOffice`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: keeping all letters in one vector with no `reserve`, and saving pointers into it. They stop being valid at the next growth.

**Reserve before you hand out addresses.**
