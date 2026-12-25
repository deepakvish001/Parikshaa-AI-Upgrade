A colony cricket club keeps one record for every innings: the batter's name, the runs made and the balls faced. The coach calls an innings **quick** when the runs are at least `min_runs` **and** the runs are at least equal to the balls faced.

**Write the function `quick_knocks(records, min_runs)`.** `records` is a list of tuples `(name, runs, balls)`. Return a list of the names of the quick innings, in the order of the records. A name appears once for each quick innings of that batter. Do not change `records`.

The program around the function reads the records, calls it and prints the list.
