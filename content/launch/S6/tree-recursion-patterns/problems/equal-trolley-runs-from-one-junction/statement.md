A railway yard has junctions joined by track sections in the shape of a tree. From a junction, at most one section leads down to a left junction and at most one to a right junction. Every junction has a number.

The railway picks **one** junction and sends two trolleys from it. One trolley first goes down the left section, the other first goes down the right section. Both only move downwards. Both must run over **the same number of sections**, and they may stop at any junction. A run of zero sections each is allowed.

**Find the largest total number of sections the two trolleys can cover together.**

Write the function `longestEqualRuns(root)` (in Python and C: `longest_equal_runs`) that returns this total. `root` is the top junction; the tree is already built for you from the input.
