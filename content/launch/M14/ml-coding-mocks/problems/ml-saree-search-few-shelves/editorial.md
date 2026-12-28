## Problem

**Keep sarees on shelves by their nearest centre and answer questions by opening only a few shelves.**

```text
Input       Output
1           4 3 7
2 2 7       0.500000
0 0         5 5 3
10 0
A 7 1 0
A 3 4 0
A 5 6 0
S 2 1 5 0
R 2 1 5 0
A 3 9 0
S 2 2 5 0
```

Saree 5 is only 1 away from the question but stands on the other shelf. One opened shelf therefore finds one of the two true nearest: 0.5.

## Understand The Problem

- The centres never move, so the shelf of a saree depends on its own vector only.
- Shelves are opened by the distance of their centres, not by what lies on them.
- `probe` equal to `c` always gives recall 1.

> **Note:** A question between two centres is the hard case. Its neighbours are spread over several shelves.

## Coming Up With The Solution

### Example 1: a question near a border

Centres 0 and 10, sarees at 4 and 6, question 4.9. Shelf 0 is nearer and holds 4, which is 0.81 away. The saree at 6 is 1.21 away. With `k` 1 the answer is right, with `k` 2 the recall is 0.5.

**Why this example?** It shows that the recall depends on `k` too.

### Brute force

Find the shelf of every saree again for each question. With 10,000 sarees, 100 shelves and 2000 questions this is hopeless.

### Optimal

Give each number one fixed row that holds its vector and its present shelf. Adding again writes over that row, and removing writes a shelf that is never opened, so no old copy can stay. A search marks the opened shelves and picks the matching rows in one array step. The full search is the same helper with all shelves open.

## Writing The Solution

Make one `Shelves`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c * d) an add, O(c * d + items * d) a search and the extra space is O(items * d).

Common mistake: Adding a known number without leaving its old shelf. The saree is then found where it no longer belongs.

**A fast search needs a slow and exact one beside it, to know what it misses.**
