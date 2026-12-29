## Problem

**Say whether two written names may be the same name heard twice.**

```text
Input
2
{"name": "Laxmi Chowdhari", "shop": ["Lakshmi Chaudhary", "Lakshmi Patil", "Smt. LAXMI CHOUDHRY"]}
{"name": "Venktesh", "shop": ["Venkatesh", "Dr. Venkatseh", "Pooja"]}

Output
{"alike": [1, 3]}
{"alike": [1]}
```

`Laxmi Chowdhari` and `Lakshmi Chaudhary` have the same keys. `Choudhry` lacks one letter of the key, which a key of five letters may.

## Understand The Problem

- The key joins spellings of one sound: `ksh` and `x`, `au` and `ow`, `ee` and `i`.
- The slip rule joins typing mistakes, and only between long keys.
- A changed letter is refused, because it is usually another name.

> **Note:** "Alike" is a suggestion. Give it some points in a score, or show it to a person; never join two patients by the name alone.

## Coming Up With The Solution

### Example 1: Meera, Mira and Maira

`meera` becomes `mira` by its sound, so it equals `Mira`. `maira` keeps its `a`. It is one letter longer than `mira`, but `mira` has four letters, so the slip rule is closed: not alike.

**Why this example?** In short names nearly every letter makes another person.

### Brute force

Write down all texts a key can become by one lost letter or one swap, about twice its length, and look for the other key among them. It is easy to trust and good for testing, but it builds many texts for each pair.

### Optimal

Make both lists of words and stop if their numbers differ. For two keys check length, first and last letter, then walk to the first difference. If one key is longer by one, the rest after the extra letter must be equal. If the lengths are equal, the next two letters must be crossed and the rest equal.

## Writing The Solution

Read the input, call `alike`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) per pair of words and the extra space is O(L).

Common mistake: Pairing words with `zip` before comparing the counts. `zip` stops at the shorter name, so `Sunita` fits every `Sunita` with a surname.

**Forgive the ear and the hand, but not a different name.**
