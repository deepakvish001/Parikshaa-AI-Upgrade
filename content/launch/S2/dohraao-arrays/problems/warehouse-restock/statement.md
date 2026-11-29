Raghav runs a small warehouse in Ludhiana that keeps spare parts for cycle shops. Every part has an **item number** from 1 to 1000. Twice a day his helpers walk the racks and write **stock records**: an item number and how many boxes of it they counted on one rack.

The same item can sit on many racks, so the same item number can appear in **several records**. Add them up: the **total** of an item is the sum of all its records in that check.

Raghav also has a **threshold** `r`. An item with a total **below** `r` must be restocked.

You get `t` checks. Each check is separate: it has its own records and its own `r`, and nothing carries over from one check to the next.

**For each check, print the item numbers whose total is below `r`, in increasing order. If there are none, print `OK`.**

Only items that appear in the check count. An item with no record in the check is not printed, because nobody counted it there. A total exactly equal to `r` is not below `r`.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
