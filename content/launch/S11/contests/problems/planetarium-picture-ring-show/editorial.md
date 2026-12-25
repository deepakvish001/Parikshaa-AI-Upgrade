## Problem

**Pictures on a circle are rotated, mirrored and exchanged, and we must say which picture is where.**

```text
Input   Output
5 6     4
1 2 0   4
4 1 0   1
2 0 0
3 1 5
4 1 0
5 4 0
```

The move puts 4 5 1 2 3 on the places, so the first answer is 4. The mirror gives 3 2 1 5 4, the exchange of places 1 and 5 gives 4 2 1 5 3, so place 1 shows 4 and picture 4 is on place 1.

## Understand The Problem

- A move and a mirror change the place of every picture.
- An exchange changes only two pictures.
- Both directions of question are asked: place to picture and picture to place.

> **Note:** A move of k places is the same as a move of k mod n places.

## Coming Up With The Solution

### Example 1: A circle of four

Take 1 2 3 4 and mirror it: 4 3 2 1. Move by 1: 1 4 3 2. In our form, index i sits on place (d·i + off) mod 4 with d = -1. The mirror sets off to 3, the move sets it to 0. Index 0 is on place 1 and index 1 is on place 4, which matches.

**Why this example?** It shows that two numbers describe the whole circle after any mix of moves and mirrors.

### Brute force

Keeping a real list costs n steps for a move, a mirror or a search. With 60000 commands and 100000 pictures that is several billion steps.

### Optimal

Keep pic (index to picture) and at (picture to index) unchanged by moves and mirrors. Store d and off with place = (d·index + off) mod n, counting from 0. A move adds k to off. A mirror sends place P to n-1-P, so d changes sign and off becomes n-1-off. The reverse map is index = d·(place - off) mod n.

## Writing The Solution

Read the input, call `runShow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:planetarium-picture-ring-show-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: Changing only the direction on a mirror, or forgetting that the remainder of a negative number is negative in C++ and Java.

**When everything moves together, move the origin instead.**
