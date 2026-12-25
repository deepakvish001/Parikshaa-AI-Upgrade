## Problem

**Reverse the characters of every word without breaking emoji, and count the text in two ways.**

```text
Input        Output
2            6 6 iaJ oH
Jai Ho       10 9 og 🎬 !won
go 🎬 now!
```

`Jai Ho` has 6 units and 6 code points, and its words become `iaJ` and `oH`. In `go 🎬 now!` the clapper board takes 2 units, so there are 10 units but 9 code points.

## Understand The Problem

- `length` counts code units, not the characters you see.
- A surrogate pair is two units that only mean something together, in that order.
- Only the letters inside a word move; the words and spaces stay.

> **Note:** the string itself cannot be edited, so you build a new one.

## Coming Up With The Solution

### Example 1: two emoji together

Take the word `a🥁`. Its units are `a`, high half, low half, so `length` is 3. Reversing the units gives low half, high half, `a`: the two halves are in the wrong order and no longer form a drum. Spreading gives the code points `a` and `🥁`; reversed, that is `🥁a`.

**Why this example?** it shows exactly what goes wrong when the pair is cut.

### Brute force

Loop over the indexes with `charCodeAt`. When a unit lies between `0xD800` and `0xDBFF`, take it together with the next one. Collect the pieces and reverse them. It works, but the ranges are easy to get wrong.

### Optimal

The string iterator already knows about surrogate pairs. `[...word]` gives one element per code point, so reverse that array and `join("")`. The number of code points is `[...text].length`, and the number of units is `text.length`.

## Writing The Solution

Read the input, call `mirrorCaption`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L) and the extra space is O(L).

Common mistake: using `split("")`, or printing `length` as the number of characters.

**For characters, iterate the string; `length` and `[i]` speak about code units.**
