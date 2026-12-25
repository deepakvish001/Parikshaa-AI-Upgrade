A railway has stations `1` to `n` and one-way links. A link `u v` goes from station `u` to station `v`. The network was built as a **branching line**: one head station with no link coming in, every other station with exactly one link coming in, and every station reachable from the head by following links.

Later, **one extra link** was added between two different stations. Now there are `n` links, listed in some order. You do not know which station was the head.

**Find a link whose removal makes the network a branching line again.** If several links would do, take the one that appears **last** in the list.

Write the function `extraLink(n, from, to)` (in Python and C: `extra_link`). Link `i` (from 0) goes from `from[i]` to `to[i]`. Return the position `i` of the link to remove; the program prints that link.
