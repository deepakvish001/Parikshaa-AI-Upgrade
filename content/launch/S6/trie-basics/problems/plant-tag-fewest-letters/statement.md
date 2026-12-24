A forest nursery has `n` plants with different names. A ranger writes a short tag for each plant: the first few letters of its name.

A tag is **clear** when no other plant's name starts with it. **For each plant, find the number of letters in its shortest clear tag.** If even the whole name starts another plant's name, the ranger writes the whole name, so the number is the length of the name.

Write the function `tagLengths(names)` (in Python and C: `tag_lengths`) that returns one number for each plant.
