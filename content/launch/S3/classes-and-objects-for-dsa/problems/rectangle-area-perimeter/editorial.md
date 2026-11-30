## Problem

**Meena lays floor tiles in Jaipur. Each room on her plan is a rectangle with the corners (x1, y1) and (x2, y2). For every room, print its area and its perimeter.**

```
Input:
3
2 3 7 5
0 0 1000000000 1000000000
4 4 5 5

Output:
10 14
1000000000000000000 4000000000
1 4
```

The first room is 5 wide and 2 high. Its area is 5 · 2 = 10 and its perimeter is 2 · (5 + 2) = 14. The second room is the largest possible one. The third is a single 1 by 1 square.

## Understand The Problem

Let's not jump to code. Let's read slowly and ask questions first.

> **Note:** In an interview, say what the input looks like before you solve anything. Here the most important question is "how big can one side be?"

Break the statement into parts:

- **A room is given by 2 corners.** (x1, y1) is the bottom-left corner and (x2, y2) is the top-right corner.
- **Width and height come from the corners.** Width = x2 − x1 and height = y2 − y1.
- **Two numbers per room.** First the area, then the perimeter, on one line.

The shape of the solution, before we know it:

```
room(x1, y1, x2, y2) -> area, perimeter
```

### Questions about the input

- How many rooms? **1 to 10^4.**
- Can a side be 0? **No.** x1 < x2 and y1 < y2, so every side is at least 1.
- How large can a corner be? **Up to 10^9.** So a side can be up to 10^9.

### Questions about the output

- Largest area? **10^9 · 10^9 = 10^18.** That needs a 64-bit type.
- Largest perimeter? **2 · (10^9 + 10^9) = 4 · 10^9.** That is also above the 32-bit limit 2147483647.

## Coming Up With The Solution

Let's try a few rooms by hand.

**Example 1:** corners (2, 3) and (7, 5). Width 5, height 2, area 10, perimeter 14.

**Why this example?** Width and height are different, so a mix-up between them shows. It is also small enough to draw on paper.

**Example 2:** corners (4, 4) and (5, 5). Width 1, height 1, area 1, perimeter 4.

**Why this example?** It is the smallest room. A perimeter of w + h = 2 is clearly wrong here: a 1 by 1 square has 4 sides of length 1.

**Example 3:** corners (0, 0) and (46341, 46341). Area 2147488281.

**Why this example?** 46341 is the first side whose square does not fit in a 32-bit `int` (46340 · 46340 = 2147395600 still fits). A program that multiplies in `int` breaks right here.

**Example 4:** corners (0, 0) and (10^9, 10^9). Area 10^18, perimeter 4000000000.

**Why this example?** It is the largest room. It checks that both answers really use 64 bits.

Observations:

- Every room needs the same 4 numbers and the same 2 formulas.
- The formulas only need the width and the height, never the corners themselves.
- This is a natural place for a small type of our own: a rectangle that knows how to measure itself.

### Brute force

Think of the room as a grid of 1 by 1 tiles. Count the tiles one by one for the area. Walk around the edge one unit at a time for the perimeter.

```
area = 0
for each column from x1 to x2 - 1:
    for each row from y1 to y2 - 1:
        area = area + 1
perimeter = (x2 - x1) + (y2 - y1) + (x2 - x1) + (y2 - y1)
```

This is clearly correct, but the tile loop runs w · h times. For the largest room that is 10^18 steps. Even at 10^9 steps per second it would take more than 30 years.

### Optimal

Don't count tiles; multiply. A room of width w and height h has h rows of w tiles each, so its area is w · h. Its edge has 2 sides of length w and 2 sides of length h, so its perimeter is 2 · (w + h). Each room now takes a few steps.

Now the design part of this chapter. We put the 4 corners into one type, `Rect`, and give it the methods `width()`, `height()`, `area()` and `perimeter()`. The corners are **fields**. The measurements are **methods**: they read the fields and return a value. The main loop then reads like the problem: make a `Rect`, ask its area, ask its perimeter.

- In C++ we use a `struct`. Its members are public by default, which is fine for a plain bundle of data. The methods are marked `const` because they only read.
- In Java a `record` fits well: `record Rect(long x1, long y1, long x2, long y2)`. Java writes the constructor and the getters for us, and the fields can never change.

> **Note:** Copying a C++ `struct` copies all 4 numbers, so a copy can change without touching the original. In Java, `Rect b = a;` copies only the reference: both names point at the same object. A record is safe to share because nobody can change its fields.

Now the tempting wrong turn. Each side fits in an `int`, so you may store the corners as `int` and write `long long area = (x2 - x1) * (y2 - y1);`. **But this gives the wrong answer!** Both factors are `int`, so the product is computed in 32 bits and wraps around before it reaches the `long long`. On the room (0, 0)–(46341, 46341) it prints a negative number. The fix is to keep the fields 64-bit (`long long` in C++, `long` in Java), so every product starts in 64 bits.

> **Note:** The type of `a * b` is decided by `a` and `b`, not by the variable that receives it. Make the fields 64-bit, or cast one factor: `1LL * w * h` in C++, `(long) w * h` in Java.

## Writing The Solution

Sanity checks first:

- Width is x2 − x1 and height is y2 − y1 (not x2 − y1).
- Perimeter is 2 · (w + h), not w + h and not 2 · w · h.
- All fields are 64-bit. In JavaScript the reference uses `BigInt`, since 10^18 is far above 2^53.
- Fast input and one output string: there can be 10^4 rooms.

[[code-tabs]]

The C++ and Java code is the same idea line by line: one small type and 4 short methods. Python uses a class with `__init__`. C uses a plain `struct` with 2 functions, because C has no methods.

## Testing / Reflection

Let's run the code on 2 rooms, (1, 1)–(4, 3) and (0, 0)–(5, 5), and watch each `Rect` measure itself.

[[visual:rect-dry-run]]

**Time complexity:** O(1) per room, O(t) in all. The tile loop was O(w · h) per room.

**Space complexity:** O(1) besides the output; each `Rect` lives only for one turn of the loop.

Interesting observations:

- **The type made the code read like the problem.** `r.area()` says what it does. A line like `(c - a) * (d - b)` does not.
- **Methods keep a formula in one place.** If the perimeter is wrong, you fix it once, inside `perimeter()`.
- **Small inputs can still give huge outputs.** The sides fit in `int`, but the area does not.

Common mistakes:

- Multiplying 2 `int` values and storing the result in a `long long`.
- Writing the perimeter as w + h or as 2 · w · h.
- Swapping a corner: x2 − y1 instead of x2 − x1.

Related problems in this chapter: `topper-of-the-class` (a type with a name and marks) and `closest-point-to-hub` (a point type that knows how to compare itself).

Interview follow-ups:

- **What if the corners can be given in any order?** Take w = |x2 − x1| and h = |y2 − y1| inside the constructor. The methods stay the same.
- **What if you also need the overlap of 2 rooms?** Add a method `overlap(other)`: its width is min(x2) − max(x1), or 0 if that is negative, and the same for the height.

**Revision card:** a `Rect` holds 4 corners as 64-bit fields; area = w · h, perimeter = 2 · (w + h); the area reaches 10^18.

**Give the data a type and the formulas a home, and the main loop becomes 3 clear lines.**
