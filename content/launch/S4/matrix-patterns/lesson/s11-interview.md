Matrix questions are interview favourites: "print a matrix in spiral order", "rotate an image by 90 degrees in place", "search a matrix whose rows and columns are sorted", "set matrix zeros with O(1) extra space" and "print the diagonals in zig-zag order".

A good answer follows a path:

1. Ask about the shape. Is it square? Can n or m be 1?
2. Say the simple way first: a visited array, a copy, or extra arrays.
3. Then give the pattern: 4 boundaries, transpose + reverse, the top-right corner, or flags in row 0 and column 0.
4. Say why it is right: the stop checks, `(i, j) -> (j, n - 1 - i)`, the row or column each compare drops, the order of the phases.
5. Walk a small case out loud, including a single row.

In contests (ratings about 1000 to 1400), they come inside bigger problems: turn a pattern before comparing, walk the rings, or group cells by `i + j`.

> **Note:** After the sorted search, interviewers often ask "why not the top-left corner?" Answer with the two bigger neighbours.
