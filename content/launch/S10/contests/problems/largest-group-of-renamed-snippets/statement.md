Find the largest group of length `m` snippets that become the same by renaming variables.

A file is a row of `n` tokens. A **positive** token `v` is the variable with id `v`. A **negative** token is a keyword or operator. A *snippet* is a block of exactly `m` tokens in a row.

Two snippets are **clones** if a one-to-one mapping of variable ids changes the first into the second:

- two different variables never get the same new name;
- keywords are never renamed: where one snippet has a keyword, the other has the same keyword;
- a snippet is a clone of itself.

**Print the size of the largest group of snippets that are all clones of each other, and the smallest start position that belongs to a group of that size.** Positions start from 1. Snippets may overlap.

Write the function `cloneGroup(n, m, code)` (in Python and C: `clone_group`).
