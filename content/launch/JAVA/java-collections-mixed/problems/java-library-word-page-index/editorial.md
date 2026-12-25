## Problem

**How do you answer word and prefix questions while booklets come and go?**

```text
Input                 Output
6                     yes
add 7 3 ant art ant   yes
add 2 1 art           2 2 7
find art              ant:1 art:2
prefix a              1 7
both ant art          2 2 7
find art
```

`art` is in booklets 2 and 7, `ant` only in 7, so both are in one booklet, 7. The last `find` shows nothing was lost.

## Understand The Problem

- A word counts once for each booklet, however often it is written there.
- A word that left every booklet is gone from the index.

> **Note:** A set you get from the map is the map's own set, not a copy.

## Coming Up With The Solution

### Example 1: a word disappears

Add booklet 4 with `pea pig` and booklet 5 with `pig`. The map is pea: 4, pig: 4 and 5. Remove 4. `pea` has no id left, so delete the key; `pig` keeps 5. Now `prefix p` shows only `pig:1`.

**Why this example?** without deleting the key, `pea:0` would appear.

### Brute force

On every prefix question, test all words with `startsWith`. With 60000 words and 34000 questions that is two billion checks.

### Optimal

Store word to sorted ids in a `TreeMap`, and id to its set of words for removal. All words beginning with `s` form one block of the sorted keys, from `s` up to `s` followed by `{`, the character after `z`. `subMap` gives that block as a view, and you stop after three entries. For two words, copy one id set, then `retainAll`.

## Writing The Solution

Make one `Index`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((q + W) log W) plus the copies for both and the extra space is O(W).

Common mistake: calling `retainAll` directly on a set of the index, which silently deletes ids.

**Views are cheap to read and dangerous to edit.**
