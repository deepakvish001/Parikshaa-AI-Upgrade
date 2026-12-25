A hill state will link `n` ropeway stations. Station `i` has a **start load** `a[i]` and a **stop load** `b[i]`.

A ropeway can be built between **any** two different stations `i` and `j`. A trip from `i` to `j` needs `a[i] + b[j]` units of power, and a trip from `j` to `i` needs `a[j] + b[i]` units. One motor serves both directions, so the ropeway costs the **larger** of the two numbers.

**Find the smallest total cost of ropeways such that every station can be reached from every other station,** possibly by changing ropeways on the way.

Write the function `ropewayCost(n, a, b)` (in Python and C: `ropeway_cost`) that returns this cost. The values `a[0]` and `b[0]` belong to the first station.
