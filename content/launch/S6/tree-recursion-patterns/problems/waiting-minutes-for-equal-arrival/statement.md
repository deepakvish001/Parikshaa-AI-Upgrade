Add waiting minutes to roads of a binary tree so that buses reach every last stop at the same minute, with the smallest total added.

- From every stop at most one road goes to a left stop and at most one to a right stop.
- The number of a stop is the **minutes** its bus needs on the road **into** that stop. The top number is the road from the stand to the first stop.
- A **last stop** has no road going further.
- Roads may only be made **slower**, by whole minutes. One added minute delays every last stop below that road.

**Return the smallest total number of minutes added.**

Write the function `waitingMinutes(root)` (in Python and C: `waiting_minutes`) that returns this total. `root` is the first stop; the tree is already built for you from the input.
