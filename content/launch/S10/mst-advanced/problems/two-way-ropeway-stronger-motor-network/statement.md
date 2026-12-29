Find the smallest total cost of ropeways that lets every station reach every other.

There are `n` stations. Station `i` has a **start load** `a[i]` and a **stop load** `b[i]`.

A ropeway can be built between **any** two different stations `i` and `j`. A trip from `i` to `j` needs `a[i] + b[j]` units of power, and a trip from `j` to `i` needs `a[j] + b[i]` units. The ropeway costs the **larger** of the two numbers.

**Return the smallest total cost such that every station can be reached from every other,** possibly by changing ropeways on the way.

Write the function `ropewayCost(n, a, b)` (in Python and C: `ropeway_cost`). The values `a[0]` and `b[0]` belong to the first station.
