## Problem

**Which class template holds two entries of any types and can hand out a flipped or copied card without changing itself?**

```text
Input      Output
asha 5     asha 12
3 8        8 7 3 8
red gold   blue gold red gold
4          ravi 12
1 2 12
2 3 7
3 4 blue
1 1 ravi
```

Card 1 becomes `asha 12`. Card 2 is `(3, 8)`, so flipped it is `(8, 3)`, and setting its second entry gives `8 7` while card 2 stays `3 8`. The copy of card 3 reads `blue gold` and card 3 stays `red gold`.

## Understand The Problem

- The three cards are three different classes made from one template.
- Lines for `op` 3 and 4 show the new card first and the old card after it.

> **Note:** the type of a flipped card has the two type names the other way round.

## Coming Up With The Solution

### Example 1: a flip of a mixed card

Take `Duo<string, int>` holding `neha 4`. `flipped()` builds a `Duo<int, string>` holding `4 neha`. Calling `setSecond("om")` on it gives `4 om`. The first card still holds `neha 4`.

**Why this example?** the two objects share nothing, and their types differ.

### Brute force

Write `NameCount`, `TwoNumbers` and `TwoWords` as three classes, and a fourth for a flipped `NameCount`. Every method is typed four times.

### Optimal

A class template takes `A` and `B`. Inside it they are used like ordinary type names for the members, the parameters and the return types. The compiler makes a real class for every pair that the program uses. Plain members are enough: the default copy copies both values, and `flipped()` returns `Duo<B, A>(b, a)`.

## Writing The Solution

Make one `Duo`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: keeping the values behind pointers or in `static` members, so that changing a copy also changes the original.

**Plain members give every object, and every copy, its own values.**
