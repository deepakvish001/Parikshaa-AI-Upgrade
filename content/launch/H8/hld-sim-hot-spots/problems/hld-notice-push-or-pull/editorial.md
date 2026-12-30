## Problem

**Draw the line between pushed and pulled accounts, and rent the workers and nodes that this line needs.**

```text
Input
2
{"users": 100000, "groups": [[100, 6000, 1800], [2000, 100, 90], [50000, 3, 36]], "opens": 200, "node_ops": 1000, "read_ms": 2, "write_ms": 4, "open_ms": 20, "reach_s": 60, "worker_price": 20, "node_price": 60, "budget": 100}
{"users": 100000, "groups": [[100, 6000, 1800], [2000, 100, 90], [50000, 3, 36]], "opens": 200, "node_ops": 1000, "read_ms": 2, "write_ms": 4, "open_ms": 3, "reach_s": 60, "worker_price": 20, "node_price": 60, "budget": 200}

Output
{"line": 2000, "workers": 2, "nodes": 1}
store:ok open_time:ok reach:ok cost:ok
null
no design
```

The line at 2000 followers saves both sides: small accounts cost 100 writes a second, big ones 300 lookups.

## Understand The Problem

- Pushing costs writes when a notice is posted. Pulling costs lookups each time somebody opens the app.
- A small account has few followers, but a user follows many of them. A big one is the other way round.
- Both kinds of work meet in one store, so each slows the other.

> **Note:** `line` is compared with the followers of one account, not of the group together.

## Coming Up With The Solution

### Example 1: one district account

Say an account with 400000 followers posts 9 notices an hour, 1000000 people use the app, and it is opened 500 times a second. Pushing makes 400000 * 9 / 3600 = 1000 writes a second. Pulling adds 500 * 0.4 = 200 lookups a second.

**Why this example?** Pulling is 5 times cheaper for this account. For a ward member with 100 followers the sum turns round.

### Brute force

100 numbers of nodes, 501 of workers and up to 9 useful lines are about 450000 designs for one case, each with fractions.

### Optimal

Only the lines 0 and each group's `followers` part the groups anew. For one line and one number of nodes, `busy` is known. A worker then makes `1000 * (1 - busy) / write_ms` pushes a second, and together they must manage the steady `pushes` plus the largest account within `reach_s`. One division, rounded up, gives the workers. Then test all needs. Do this for every number of nodes the budget pays for.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(groups · nodes) and the extra space is O(1).

Common mistake: Settling the store first and the workers after it. At 70% busy a push takes more than 3 times as long as in an idle store, so the fewest nodes can go with the most expensive crowd of workers.

**Push what few people follow, pull what everybody follows, and size the store for both.**
