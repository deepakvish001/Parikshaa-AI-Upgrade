Buses leave a district stand together and follow roads that split like a tree. From every stop, at most one road goes to a left stop and at most one to a right stop. The number of a stop is the **minutes** its bus needs on the road **into** that stop. The top number is the road from the stand to the first stop.

A **last stop** has no road going further. The manager wants the buses to reach **every last stop at the same minute**. She may only make roads **slower**, by adding whole waiting minutes to any road. One added minute on a road delays every last stop below it.

**Find the smallest total number of minutes she has to add.**

Write the function `waitingMinutes(root)` (in Python and C: `waiting_minutes`) that returns this total. `root` is the first stop; the tree is already built for you from the input.
