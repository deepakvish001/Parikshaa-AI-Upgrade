## Problem

**Keep each level within its size by merging downwards, without bringing a deleted room back.**

```text
Input                                Output
7                                    0 3
2 2                                  2 3
flush 101=asha 102=bina 103=chitra   2 3
flush 102=- 205=dev                  1: 102=- 205=dev
flush 300=-                          2: 101=asha 102=bina 103=chitra
show                                 0 3
flush 101=esha                       1: empty
show                                 2: 101=esha 103=chitra 205=dev
```

`bina` lives on level 2 and her mark on level 1. As long as they are on different levels the mark has to stay. In the last merge they meet, nothing is below, and both go.

## Understand The Problem

- A delete is written like any other entry, because the runs below are not changed at once.
- A mark is rubbish only when there is nothing left for it to hide.
- The two ends of a run can say "surely not here". They cost no read.

> **Note:** The rule may keep a mark that hides nothing, like that of 25 in sample 2. This costs a little room and is never wrong.

## Coming Up With The Solution

### Example 1: a hole between the levels

Level 3 holds rooms 1 to 4, level 2 is empty. The mark of 2 is merged into level 2. The two sides of this merge do not know any older room 2, and still the mark must live: level 3 has `bina` in room 2.

**Why this example?** It shows that "the merge has not seen an older entry" is not enough. All levels below count.

### Brute force

Keep a flat list of entries with level and age, and sort for each merge. It gives the same levels, but it reads all entries again and again.

### Optimal

Write one method that merges two sorted runs with two fingers; at the same room the newer entry goes out and the older is skipped. Before it writes a mark, it asks the ends of all levels below the target. `flush` calls it for level 1, and as long as the target is too large its run becomes the newer side for the next level.

## Writing The Solution

Make one `RoomLevels`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(entries of the two levels) per merge and the extra space is O(entries).

Common mistake: Dropping marks in every merge to save room. All looks fine until somebody asks for a room whose old entry lies two levels down: a student who left is living there again.

**A delete is finished only when the last older copy below can no longer exist.**
