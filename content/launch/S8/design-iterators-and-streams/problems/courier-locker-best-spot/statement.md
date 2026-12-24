A courier company has customers along one long straight road. Each customer lives `x` metres from the start. Customers join one by one. After each joins, the company wants the best spot for a single parcel locker: the spot where the **total walking distance** of all customers so far (one way, each customer once) is as small as possible.

**Write the class `LockerPlanner`** with `add(x)`: it records a new customer at `x` and returns two numbers, the best spot and the total distance to it. If several spots give the same smallest total, return the one nearest to the start. Several customers may live at the same place.

The program prints both numbers for each customer. In C, write `planner_new` and `planner_add`.
