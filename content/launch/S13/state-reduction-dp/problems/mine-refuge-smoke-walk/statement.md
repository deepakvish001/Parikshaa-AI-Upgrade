A coal mine has `n` chambers. Chamber `1` is at the top, and every other chamber `i` is joined by one tunnel to chamber `up[i]`, which has a smaller number. Miners can walk through a tunnel in both directions.

The safety officer turns some chambers, at least one, into **refuges**. A refuge in chamber `v` costs `cost[v]`. When the alarm rings, all `crew[v]` miners of chamber `v` walk together to one refuge, the one that is best for the plan. Smoke gets worse with every tunnel. So if they walk through `d` tunnels, the plan is charged `crew[v] · d · d`. A crew whose own chamber is a refuge does not walk and is charged nothing.

The **bill** of a plan is the cost of all its refuges plus the charges of all crews. **Find the smallest possible bill.**

Write the function `safestPlan(n, up, crew, cost)` (in Python and C: `safest_plan`) that returns this number.
