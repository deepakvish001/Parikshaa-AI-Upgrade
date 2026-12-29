Keep a points board and report the leader after every change, giving ties to whoever has held the total longest.

A rider joins the board with the first points they get, starting from `0`. Points can be added or taken away, so a total can be negative.

The **leader** is the rider with the highest total. If several riders have it, the leader is the one who has **had that total for the longest time**: a rider's total is as old as the last change made to it.

- `add(rider, points)`: add `points` to the rider's total. Return the leader.
- `leave(rider)`: remove the rider from the board, if there. Return the leader, or `0` if the board is empty.

A rider who joins again starts from `0`.

**Write the class `RiderBoard`** with the constructor `RiderBoard()` and these two methods. A call must not read through all riders. In C the constructor is `board_new`.
