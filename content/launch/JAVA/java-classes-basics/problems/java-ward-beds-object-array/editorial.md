## Problem

**Which classes keep track of who lies in which bed of a ward?**

```text
Input      Output
2 1 6      1
1 1 ali    2
1 1 bina   -1
1 1 ali    1
2 1 ali    1:- 2:bina
3 1        1:-
3 2
```

`ali` and `bina` fill beds 1 and 2. A second admit of `ali` is refused. After the discharge bed 1 shows `-`, and ward 2, never used, shows one empty bed.

## Understand The Problem

- The bed number is the array index plus one.
- A name is searched in one ward only.

> **Note:** the smallest empty number wins, also when it was freed a moment ago.

## Coming Up With The Solution

### Example 1: a gap in the middle

Three beds hold `p`, `q` and `r`. Discharging `q` returns 2 and the ward reads `1:p 2:- 3:r`. Admitting `s` returns 2. Admitting `p` again returns `-1`, although no other check is needed.

**Why this example?** it shows that a freed bed is found again by scanning from the start.

### Brute force

A string array in `main` for each ward would hold the names, but the search and the printing would be written again for each request, and nothing would keep others from writing into the array.

### Optimal

`Bed` holds one private name, `null` when empty. `Ward` creates the array and then creates a `Bed` in every place; without that second step the first use throws a `NullPointerException`. `admit` first searches for the name, then takes the first empty bed. `toString` walks the array and uses each bed's own `toString`. Compare names with `equals`, not `==`.

## Writing The Solution

Make one `Ward`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: keeping a counter and always using the next bed. It works until the first discharge, then the freed bed stays unused.

**An array of objects holds references, so make every object before you use it.**
