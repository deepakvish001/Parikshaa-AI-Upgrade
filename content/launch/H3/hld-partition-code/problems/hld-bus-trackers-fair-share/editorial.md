## Problem

**Place each bus on the first server around the circle that is below a cap, and keep caps and counts right when buses and servers come and go.**

```text
Input         Output
16            r3 hans
101 1 50      r28 mor
up mor        r33 hans
up hans       r34 mor
up titar      r15 titar
connect r3    r17 titar
connect r28   r33 -> mor
connect r33   moved 1
connect r34   r14 titar
connect r15   r8 hans
close r3      r33 mor
connect r17
down hans
up hans
connect r14
connect r8
connect r33
```

`r3`, `r28`, `r33` and `r34` all lie just before `hans`. Without a cap `hans` would get all four; with 50 percent extra it gets two and `mor` the other two.

## Understand The Problem

- The cap follows the crowd: it grows with each bus and falls when buses go or a server comes.
- Placed buses do not move for a lower cap. Moving them would cut good connections.
- A failure is the hard moment: many buses look for a place at once, and the cap keeps one neighbour from getting them all.

> **Note:** There is always room. Before the new bus the servers hold `K - 1` buses in all, and `N` times the cap is at least `K`.

## Coming Up With The Solution

### Example 1: the cap when a server dies

Take `extra` 0, three servers with 2 buses each. One dies. Its two buses are taken out: 4 are left. For the first `K` is 5 and `N` is 2, so the cap is 3; for the second `K` is 6 and the cap is 3. Each of the two servers ends with 3.

**Why this example?** The cap is worked out anew for each bus, from the servers that are left.

### Brute force

Count every load by reading the list of placed buses, for every server met. With 2000 buses and 20 servers that is up to 40000 steps for one bus.

### Optimal

Keep a count for each server and a dict from bus to server; it also keeps the order of placing. Find the start of the walk by binary search in the sorted points, then go on while the server's count has reached the cap. `down` takes out the points and all its buses first, and then calls `connect` for each.

## Writing The Solution

Make one `Balancer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log p + p) at worst per bus, for p points and the extra space is O(K + p).

Common mistake: Leaving the new bus out of `K`. Then the very first bus has a cap of 0 and finds no server, and later caps grow one bus too late.

**Hashing says where a key would like to go; the cap says how much one server must bear.**
