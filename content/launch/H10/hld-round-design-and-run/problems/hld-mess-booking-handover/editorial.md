## Problem

**Mend a design that you did not make, with at most three changed numbers.**

```text
Input
2
{"views": 5600, "bookings": 400, "server_rps": 1000, "pages": 300, "fresh_s": 20, "read_ms": 5, "write_ms": 20, "core_conns": 10, "server_price": 20, "core_price": 1, "budget": 420, "design": {"servers": 8, "pool": 30, "cache_s": 0, "replicas": 2, "cores": 16}}
{"views": 5600, "bookings": 400, "server_rps": 1000, "pages": 300, "fresh_s": 20, "read_ms": 5, "write_ms": 20, "core_conns": 10, "server_price": 20, "core_price": 1, "budget": 420, "design": {"servers": 6, "pool": 30, "cache_s": 0, "replicas": 2, "cores": 16}}

Output
{"servers": 8, "pool": 2, "cache_s": 20, "replicas": 0, "cores": 16}
servers:ok connections:ok database:ok cost:ok changes:ok
null
no design
```

The pool, the cache and the replicas are changed. Servers and cores stay, although 13 cores would now do: that would be a fourth change.

## Understand The Problem

- A need that fails can often be mended by more than one number.
- Too much is a fault as well: spare replicas take the money that something else needs.
- A machine with twice the cores costs four times as much, so many reads may ask for several small machines.

> **Note:** Few changes are a real wish. Each one has to be tested, rolled out and explained to the team that wrote the design.

## Coming Up With The Solution

### Example 1: what one more server does

Say 10 servers with a pool of 5 open 50 connections. Doubling the servers opens 100 and doubles the page reads too, since every cache is filled on its own. Load gets better, connections and database get worse.

**Why this example?** A repair of one need can break two others, so repairs done one after the other run in circles.

### Brute force

Choose the three numbers in ten ways and try all their values: hundreds of thousands of designs for one handover.

### Optimal

Find for each number the values worth trying. A changed cache should be kept as long as allowed: that only removes reads. A changed pool should be the smallest that carries the bookings, and changed cores the fewest that carry work and connections; both only save. So each of these three has two candidates, the old value and the best new one. Servers and replicas pull both ways, so try them all: at most 60 times 9 times 8 designs. Count the changes and keep the cheapest with three or fewer.

## Writing The Solution

Read the input, call `mend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(servers · replicas) and the extra space is O(1).

Common mistake: Drawing your own best design first and then asking how far it is from the old one. The best design with three changes is often another one.

**Read a handed-over design for what it does well, because every number you leave alone is work saved.**
