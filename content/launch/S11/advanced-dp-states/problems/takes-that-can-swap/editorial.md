## Problem

**Count lists of `L` takes, where lists that differ by allowed swaps count once.**

```text
Input   Output
2 3 0   4
```

With two crews that share nothing, every list can be sorted, so the film is fixed by the number of takes of crew 1. For 3 takes there are 4 choices.

## Understand The Problem

- Only neighbours can swap, but swaps can be repeated.
- Two takes of one crew look the same, so swapping them changes nothing.
- Crews that share equipment keep their order in every version of a film.

> **Note:** Counting lists and dividing does not work, because films have different numbers of versions.

## Coming Up With The Solution

### Example 1: three crews, nothing shared

Take crews 1, 2, 3 and the list 3, 2. Crew 1 cannot follow it: it could slide past 2 and 3 to the front, giving the smaller list 1, 3, 2. After crew 2, crew 1 is forbidden; after 3 then 2, crew 1 is still forbidden because it can pass both.

**Why this example?** It shows that the restriction lasts longer than one take.

### Brute force

Generate all `m^L` lists and merge them by swapping. It only works for tiny lengths.

### Optimal

Each film has exactly one smallest list in dictionary order. A list is smallest exactly when no crew `c` sits to the right of a larger crew while it can swap with that crew and everything between. So while building, keep the set of crews that would break this. After appending `c`, a crew that shares equipment with `c`, or is `c`, is blocked by this take and becomes allowed. A crew independent of `c` is forbidden if it was forbidden or is smaller than `c`. That is one bit operation: `(banned | below(c)) & free(c)`. There are `2^m` states and `m` moves for each of `L` takes.

## Writing The Solution

Read the input, call `countFilms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:takes-that-can-swap-run]]

The time complexity is O(L · 2^m · m) and the extra space is O(2^m).

Common mistake: Looking only at the last take, or never lifting a ban.

**To count objects up to swaps, count one chosen representative of each.**
