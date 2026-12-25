## Problem

**How do several tables show the same trains, so that each change touches only one pointer?**

```text
Input         Output
2 4           2 DURONTO 2
RAJ DURONTO   1 RAJ 1
P 1 2         2 DURONTO 2
S 1
I 1
S 2
```

`P 1 2` makes screen 1 hold `&platform[1]`. Entry 1 of the index was not touched and still shows platform 1.

## Understand The Problem

- A card holds letters; `platform[i]` holds the address of a card.
- A screen or index entry holds the address of a `platform[i]`, so it has two levels to follow.
- The card number printed tells whether pointers or letters were moved.

> **Note:** the index is sorted only at an `A` line; later swaps change what it shows, not its order.

## Coming Up With The Solution

### Example 1: one swap seen by two screens

Screens 1 and 2 both hold `&platform[0]`, where the card `UP` stands, and platform 2 holds `DN`. `swap_trains` exchanges `platform[0]` and `platform[1]`. No screen was written to, yet both now show `DN`, because they look at `platform[0]`.

**Why this example?** one change of one table reached every view at once.

### Brute force

Sort the index by comparing every pair, for example with a bubble sort. For 20000 platforms that is 200 million comparisons for each `A` line.

### Optimal

Work out which object must change and take its address. For trains it is two `char *` values, so the function gets `char **`. For screens it is `char **` values, so it gets `char ***`. A swap saves one value, then writes both. For the index, call `qsort` on the array of entries with element size `sizeof *index`. The comparator receives the addresses of two entries, so one step gives the `char **` and a second the name. Equal names are ordered by the addresses `a` and `b`, which lie in one array.

## Writing The Solution

Read the input, call `sort_index`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per sort, O(1) per other line and the extra space is O(n).

Common mistake: exchanging the letters with `strcpy`: the names look right, but the cards have not moved.

**To change a thing inside a function, pass its address, whatever its type already is.**
