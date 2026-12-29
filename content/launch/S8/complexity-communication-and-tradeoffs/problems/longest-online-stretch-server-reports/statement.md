Find the longest run of online minutes in a log split into blocks, using only a short report of each block.

A log records for every minute whether a phone was **online** or offline. It is split over `m` servers: server `1` holds the first block of minutes, server `2` the block right after it, and so on. Each server sends only four numbers about its block:

- `len`: the number of minutes in the block;
- `start`: how many minutes in a row at the start of the block were online;
- `end`: how many minutes in a row at the end of the block were online;
- `best`: the longest run of online minutes anywhere inside the block.

**Return the longest run of online minutes in the whole log.** A run may cross from one block into the next ones.

Write the function `longestStretch(reports)` (in Python and C: `longest_stretch`) that returns its length.
