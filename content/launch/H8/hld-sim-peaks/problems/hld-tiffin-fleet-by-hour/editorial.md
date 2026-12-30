## Problem

**Give each hour of the day just enough servers, though a new server helps only some hours after it is paid for.**

```text
Input
2
{"orders": [20, 0, 0, 0, 0, 0, 100, 300, 600, 300, 200, 500, 2000, 1900, 400, 200, 200, 300, 700, 1500, 1400, 600, 200, 80], "server_rps": 200, "delay": 1, "most_new": 6, "most": 20, "price": 10, "budget": 1300}
{"orders": [20, 0, 0, 0, 0, 0, 100, 300, 600, 300, 200, 500, 2000, 1900, 400, 200, 200, 300, 700, 1500, 1400, 600, 200, 80], "server_rps": 200, "delay": 1, "most_new": 6, "most": 14, "price": 10, "budget": 5000}

Output
[1, 1, 1, 1, 1, 1, 3, 5, 5, 3, 9, 15, 15, 14, 3, 2, 3, 5, 11, 11, 10, 5, 2, 1]
load:ok starts:ok most:ok cost:ok
null
no design
```

Hour 12 wants 15 ready servers. They are rented from hour 11, and the limit of 6 new servers makes hour 10 hold 9 already.

## Understand The Problem

- The rush is known from the clock, so nobody has to wait for an alarm.
- A server that is loading costs as much as one that works.
- Giving servers back is free and quick; getting them is slow. So the plan climbs early and drops late.

> **Note:** The day is a ring. The servers for a rush after midnight are paid for in the evening before.

## Coming Up With The Solution

### Example 1: a rush of one hour

Say hour 12 wants 9 ready servers, all other hours want 1, `delay` is 1 and `most_new` is 3. Hours 11 and 12 get 9. Hour 10 must have at least 6, hour 9 at least 3, and hour 8 is back at 1.

**Why this example?** Every one of these numbers is forced by a later hour. So no plan has fewer servers in any hour, and none has a smaller bill.

### Brute force

Try all fleets hour by hour, remembering those of the last `delay` hours. With 500 servers and a delay of 3 that is far too many states.

### Optimal

First work out how many ready servers each hour wants, rounded up. An hour's fleet is the largest want of itself and the next `delay` hours. Then walk backwards and lift an hour that is more than `most_new` below the next. Walk twice round the clock, so that a climb can cross midnight. The result is the smallest plan, so it alone is compared with `most` and `budget`.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(24 · delay) and the extra space is O(24).

Common mistake: Scaling at the moment the rush begins. The bill goes up at 12:00, and the help arrives at 13:00, when lunch is over.

**For a rush you can see coming, order servers by the time they are ready, not by the time they are needed.**
