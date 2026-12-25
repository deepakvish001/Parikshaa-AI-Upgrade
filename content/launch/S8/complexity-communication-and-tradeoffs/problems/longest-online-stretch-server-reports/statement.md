An app records, for every minute, whether Ravi's phone was **online** or offline. The log is very long, so it is split over `m` servers. Server `1` holds the first block of minutes, server `2` the block right after it, and so on.

A server does not send its log. It sends only a report of four numbers about its own block:

- `len`: the number of minutes in the block;
- `start`: how many minutes in a row at the start of the block were online;
- `end`: how many minutes in a row at the end of the block were online;
- `best`: the longest run of online minutes anywhere inside the block.

**Find the longest run of online minutes in the whole log.** A run may cross from one block into the next ones.

Write the function `longestStretch(reports)` (in Python and C: `longest_stretch`) that returns its length.
