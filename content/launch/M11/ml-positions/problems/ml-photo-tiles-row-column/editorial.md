## Problem

**Run attention over several photos packed in one row, with every tile turned by its own row and column.**

```text
Input               Output
1                   4.000000
1 1 4 1 100         4.694441
1 2                 5.264179
0 0 0 0 0 0 0 0 0
1 0 1 0 1 0 1 0 3
1 0 1 0 1 0 1 0 9
```

All tiles have the same content, so only place matters. A tile scores 1 with itself and 0.770 with its neighbour one column away; the zero key of the class token scores 0.

## Understand The Problem

- `T` is the sum of `1 + R · C` over the photos.
- A tile's row and column start at 0 again in each photo.
- The allowed pairs form one square block a photo, class token included.

> **Note:** One long count over the tiles would say that the last tile of a row and the first of the next are neighbours. Two halves tell the truth: far apart by column, close by row.

## Coming Up With The Solution

### Example 1: a photo of 2 rows and 3 columns

Its tokens are the class token and tiles 0 to 5. Tile 4 has row 4 // 3 = 1 and column 4 % 3 = 1. If the class token were counted, the same tile would be number 5 and land in column 2.

**Why this example?** It shows the two slips that a square photo or a missing class token would hide.

### Brute force

Go photo by photo and pair by pair in plain loops. A photo of about 1,000 tiles has a million pairs of tokens, times the channels and the heads.

### Optimal

Build three arrays of length `T`: photo, row and column. Multiply row and column by the `d/4` speeds and join them into a `(T, d/2)` table of angles. Turn even and odd channels with it at once. Set scores between different photos to minus infinity, then take a safe softmax.

## Writing The Solution

Read the input, call `album_attention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(H T^2 d) and the extra space is O(H T^2).

Common mistake: Dividing by `R` in place of `C`. On square photos every number is right, so the slip shows only later.

**Write down where each token is, and the angles and the mask follow from that.**
