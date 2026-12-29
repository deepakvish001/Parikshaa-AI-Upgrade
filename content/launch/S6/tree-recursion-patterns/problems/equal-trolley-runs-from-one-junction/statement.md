Pick one junction of a binary tree and send two trolleys down from it, both covering the same number of sections. Find the largest total.

- From a junction at most one section leads down to a left junction and at most one to a right junction.
- One trolley first goes down the left section, the other first down the right section. Both only move downwards.
- Both must run over **the same number of sections**, and may stop at any junction.
- A run of zero sections each is allowed.

**Return the largest total number of sections the two trolleys can cover together.**

Write the function `longestEqualRuns(root)` (in Python and C: `longest_equal_runs`) that returns this total. `root` is the top junction; the tree is already built for you from the input.
