As customers join, report the spot on a road with the smallest total walking distance, and that distance.

Customers live along one straight road, each `x` metres from the start, and join one by one. After each joins, find the spot for a single locker where the **total walking distance** of all customers so far (one way, each customer once) is as small as possible.

**Write the class `LockerPlanner`** with `add(x)`: it records a new customer at `x` and returns two numbers, the best spot and the total distance to it. If several spots give the same smallest total, return the one nearest to the start. Several customers may live at the same place.

The program prints both numbers for each customer. In C, write `planner_new` and `planner_add`.
