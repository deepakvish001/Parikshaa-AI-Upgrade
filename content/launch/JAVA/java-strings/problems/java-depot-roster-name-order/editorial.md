## Problem

**How do you order names by dictionary, ignoring case first and using it only to break a tie?**

```text
Input    Output
3        2
__ravi   Meena | ravi
Meena_   -37
ravi
```

The two `ravi` slips become equal after stripping, so there are two entries. `Meena` comes first because `m` is before `r`. The last line compares the written names, so it uses `M` (77) and `r` (114).

## Understand The Problem

- `compareTo` returns a number, not only `-1`, `0` or `1`.
- A `TreeSet` treats two names as one when the comparator returns `0`.

> **Note:** every capital letter has a smaller code than every small letter.

## Coming Up With The Solution

### Example 1: three spellings of one name

Take `Om`, `OM` and `oz`. In small letters they are `om`, `om` and `oz`. The pair `om` and `oz` differs at the second letter, so both forms of om come first. Between `OM` and `Om` the small forms give `0`, so the written forms decide: at the second letter `M` (77) is below `m` (109), so `OM` comes first. The order is `OM`, `Om`, `oz`.

**Why this example?** the first rule decides between different words, and the second only between spellings of one word.

### Brute force

Keep a plain list. For each new name, walk the list and compare letter by letter until you find its place or an equal entry. It is correct but costs up to `n * n` comparisons, four million here.

### Optimal

Call `strip()` on every name. In the comparator, first compare the lower case forms with `compareTo`. If that is not `0`, return it. Otherwise return `a.compareTo(b)`. The `TreeSet` then keeps the names in order as they arrive, and `String.join` puts the separator between them, with none at the ends.

## Writing The Solution

Make one `RosterOrder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * L * log n) and the extra space is O(n * L).

Common mistake: returning only the ignore case result, so that `Ravi` and `ravi` collapse into one entry.

**A comparator must return `0` only for things you really want to be one.**
