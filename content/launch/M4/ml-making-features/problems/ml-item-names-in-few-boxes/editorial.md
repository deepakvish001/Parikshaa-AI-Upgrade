## Problem

**Pour every sale line into a box picked by its name, and add up how common the names of each basket are.**

```text
Input                  Output
1                      0.000000 0.000000 -4.000000 1.000000
4 5 2 3                -1.000000 4.000000 0.000000 0.500000
dal dal atta tel
dal dal oil atta tel
0 0 0 1 1
2 3 1 4 1
```

Both `dal` lines and the `oil` line fall into box 2 of basket 0, two with a minus and one with a plus, so the cell holds -2 - 3 + 1 = -4.

## Understand The Problem

- The width of the table depends on `k` only, never on how many names exist.
- The last column looks at names letter by letter; the boxes look only at $h$.
- `seen` is the old data. New lines never change how common a name is.

> **Note:** Two names in one box are not an error here. It is the price of a fixed width, and more boxes make it rarer.

## Coming Up With The Solution

### Example 1: a very small basket

Let k = 2, and let the old names be gur, gur, oil and dal. The basket has gur 2, gur 1 and oil 4. gur is 371: box 1, minus. oil is 866: box 0, minus. The boxes are -4 and -3, and the last column is 0.5 + 0.5 + 0.25 = 1.25.

**Why this example?** It has a repeated item, so a lost addition shows at once.

### Brute force

For each basket read all lines again and count each name in the old list. With 15,000 lines and 15,000 old names the counting alone is 225 million comparisons.

### Optimal

Keep one $h$ per line and move all lines one letter forward together, leaving a finished name alone. Then add every line into its cell with `np.add.at`. For the last column write each name as a number in base 27, count the old ones with `np.unique`, and find the new ones by a sorted search.

## Writing The Solution

Read the input, call `fill_boxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((N + T) log T + n · k) and the extra space is O(N + T + n · k).

Common mistake: Writing `table[basket, box] += value`. NumPy reads all cells first and writes afterwards, so of two lines for one cell only one survives.

**The name picks the box, and every single line must be added.**
