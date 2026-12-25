The code review tool of a software office reads a file as a row of `n` tokens. A **positive** token `v` is the variable with id `v`. A **negative** token is a keyword or an operator.

A *snippet* is a block of exactly `m` tokens in a row. Two snippets are **clones** if one can be turned into the other by renaming variables: there is a one-to-one mapping of variable ids that changes the first snippet into the second. So two different variables can never get the same new name. Keywords are never renamed: at every place where one snippet has a keyword, the other has the same keyword. A snippet is a clone of itself.

**Find the largest group of snippets that are all clones of each other. Print its size and the smallest start position that belongs to a group of that size.** Positions start from 1. Snippets may overlap.

Write the function `cloneGroup(n, m, code)` (in Python and C: `clone_group`).
