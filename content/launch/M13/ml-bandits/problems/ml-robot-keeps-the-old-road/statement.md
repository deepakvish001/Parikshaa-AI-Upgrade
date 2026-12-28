A small robot carries parcels in a housing colony. For every trip it takes one of `k` roads, and the trip earns points: a quick trip earns many, a slow one few. It keeps one **estimate** for each road, and all of them start at 0.

This is the plan it should follow on trip `t`:

- If `coins[t] < eps`, it tries the road `spare[t]`. Otherwise it takes the road with the largest estimate. Estimates within `1e-9` of the largest count as equal, and the lowest road number wins. The ready function `first_best` does this.
- After **every** trip, the estimate of the road it took moves towards the points `x` just earned:

$$Q \leftarrow Q + s \cdot (x - Q)$$

- The share `s` of the newest trip is $1/N$ while that is at least `alpha`, where $N$ counts the trips on this road, this one included. After that `s` stays at `alpha`.

**What people saw.** For the first weeks the robot chose well. Then digging began on its favourite road. The trips there became slow, another road was clearly better, and the robot had even tried that road. Still it went back to the dug-up road again and again.

**Find the bug and repair `drive(points, coins, spare, eps, alpha)`.** `points` has one row a trip and one column a road; only the points of the road taken are seen. Return the list of roads taken and the sum of the points earned. Do not change the inputs. The starter holds the broken program: it runs, but it does not follow the plan.
