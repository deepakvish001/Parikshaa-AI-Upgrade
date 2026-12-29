For each plant name, find the length of its shortest prefix that no other name starts with.

- There are `n` plants with different names.
- A tag is the first few letters of a name. It is **clear** when no other plant's name starts with it.
- If even the whole name starts another name, the whole name is written, so the answer is the name's length.

**Return the number of letters in the shortest clear tag of each plant.**

Write the function `tagLengths(names)` (in Python and C: `tag_lengths`) that returns one number for each plant.
