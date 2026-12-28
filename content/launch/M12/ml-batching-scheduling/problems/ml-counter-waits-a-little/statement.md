At a ticket counter one clerk serves people in groups, just as a model server serves requests in batches. A group of `size` people takes `a + c · size` milliseconds, so big groups are cheaper for each person. But nobody should wait too long for a group to fill up. The clerk follows this rule.

People stand in one queue in the order of `arrival`. When the clerk is **free** and the queue is not empty, a group leaves at the first moment when at least one of these is true:

- `b` people are in the queue (the group is full);
- the person at the front has waited `w` ms **since their arrival**.

The group takes the people at the front of the queue, at most `b`, **everybody who has arrived by that moment**. All of them finish together, `a + c · size` ms later, and the clerk is free again at that same moment.

Details:

- Somebody who arrives exactly at the moment when the group leaves goes with it, if there is room.
- While the clerk is busy the waiting time goes on. So a group can leave at the very moment the clerk becomes free.
- The clerk does not know the future: even the last people wait until their group is full or `w` is over.

**Write `finish_times(arrival, b, w, a, c)`.** `arrival` is a 1-D array of whole numbers that never falls. Return the finish time of every person, in the same order.

The program around your function reads the cases and prints the results.
