## Problem

**How do you use an array of pointers to boxes and a pointer to a whole shelf in one program?**

```text
Input       Output
2           2 7 7
1 2 3 4 5   2 11 11
0 7 0 0 0   4
4
1 1 2 2
3 1
2 1 4
3 1
```

Tag 1 holds the address of box 2 of the second shelf, so adding through it changes that shelf from 7 to 11 tubes.

## Understand The Problem

- In `int *tag[20]` the brackets bind first: an array, of pointers.
- In `int (*one)[5]` the parentheses bind the star first: a pointer, to an array.

> **Note:** a tag keeps an address, so a copy of the number would not change the shelf.

## Coming Up With The Solution

### Example 1: finding a shelf from an address

Let an int be 4 bytes, so a shelf of 5 boxes is 20 bytes. A box that lies 52 bytes after the start of the shelves is on shelf number `52 / 20 = 2`, counting from 0. The 12 bytes left over make it box 3 of that shelf.

**Why this example?** it shows that one division finds the shelf, with no search.

### Brute force

Compare the address with `&shelf[s][b]` for every shelf and box. It is correct, but with 20000 shelves and 30000 questions it may need 3000000000 comparisons.

### Optimal

`tie_tag` stores `&shelf[s][b]`. All shelves lie one after another, so `shelf_of` takes the distance in bytes from `shelf` to `box` and divides by `sizeof shelf[0]`, the size of one shelf. `shelf_total` follows the pointer first, `(*one)[b]`, and adds 5 boxes. Every question takes constant time.

## Writing The Solution

Read the input, call `shelf_of`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: using `sizeof(one)` to get the length of the shelf; it is only the size of a pointer. The length is in the type, and `sizeof(*one)` is the size of the whole shelf.

**Read a declaration from the name outwards: brackets first, unless parentheses say the star comes first.**
