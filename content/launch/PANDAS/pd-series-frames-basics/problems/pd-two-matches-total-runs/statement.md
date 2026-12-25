A school cricket coach has the score sheets of two matches. Each sheet lists some players and the runs each one made. The two sheets may list **different players, in a different order**.

**Write `totals(names1, runs1, names2, runs2, asked)`.** For every name in `asked`, in the same order, return the total runs of that player over both matches. A player who is on only one sheet has just those runs. A name that is on **neither** sheet gets `-1`. A name appears at most once on one sheet, but may be asked more than once. Return a list of integers.

A pandas `Series` with the names as its index is a good tool here. The program around your function reads `t` cases and prints each answer.
