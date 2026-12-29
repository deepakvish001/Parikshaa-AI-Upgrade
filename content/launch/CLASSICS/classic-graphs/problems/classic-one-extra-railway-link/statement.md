**Find a link whose removal makes the network a branching line again.** If several links would do, take the one that appears **last** in the list.

There are stations `1` to `n` and one-way links; `u v` goes from station `u` to station `v`. A **branching line** is: one head station with no link coming in, every other station with exactly one link coming in, and every station reachable from the head by following links. **One extra link** between two different stations was added to such a network, so there are `n` links, in some order. The head is not known.

Write the function `extraLink(n, from, to)` (in Python and C: `extra_link`). Link `i` (from 0) goes from `from[i]` to `to[i]`. Return the position `i` of the link to remove; the program prints that link.
