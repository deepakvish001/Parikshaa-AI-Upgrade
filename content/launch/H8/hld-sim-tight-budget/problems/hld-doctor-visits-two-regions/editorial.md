## Problem

**Place regions, servers and perhaps a CDN so that three groups are served in time at the lowest price.**

```text
Input
2
{"groups": [{"visits": 60, "limit_ms": 180, "north": 10, "south": 60, "edge": 8}, {"visits": 30, "limit_ms": 180, "north": 60, "south": 10, "edge": 8}, {"visits": 10, "limit_ms": 300, "north": 70, "south": 80, "edge": 20}], "calls": 4, "files": 16, "server_rps": 500, "work_ms": 30, "file_trips": 3, "call_trips": 1, "home_trips": 2, "between_ms": 50, "server_price": 40, "region_price": 100, "cdn_price": 90, "budget": 280}
{"groups": [{"visits": 60, "limit_ms": 110, "north": 10, "south": 60, "edge": 8}, {"visits": 30, "limit_ms": 110, "north": 60, "south": 10, "edge": 8}, {"visits": 10, "limit_ms": 300, "north": 70, "south": 80, "edge": 20}], "calls": 4, "files": 16, "server_rps": 500, "work_ms": 30, "file_trips": 3, "call_trips": 1, "home_trips": 2, "between_ms": 50, "server_price": 40, "region_price": 100, "cdn_price": 90, "budget": 280}

Output
{"home": 0, "cdn": 1, "north": 2, "south": 0, "group_1": 0, "group_2": 0, "group_3": 0}
group_1:ok group_2:ok group_3:ok busy:ok cost:ok
null
no design
```

The files make most of the trips and most of the load, so the CDN brings the south near without a second region.

## Understand The Problem

- A CDN shortens the file trips and takes the files off the servers. The calls still travel.
- A second region shortens every trip but one: the booking goes home.
- A region has a price before its first server.

> **Note:** Sending a group to the farther region can be right, when the main database is there.

## Coming Up With The Solution

### Example 1: a second region that is slower

Say a group is 10 ms from the south and 60 ms from the north, where the home is. A page needs 2 round trips. In the south that is 20 ms, plus 2 trips home of 50 ms: 120. Sent to the north, it is 120 as well, and without a second region to pay for.

**Why this example?** The near region won 100 ms on the page and lost them all on the booking. Add the whole path, not the first step.

### Brute force

32 shapes with every pair of server counts are over 300000 designs for a case.

### Optimal

Choices without a size come first: home, CDN and the region of each group. That is only 32 shapes. In a shape every trip is known, so what is left of a group's limit is its time for work. `work_ms / (1 - busy)` must fit in it, and this gives the highest `busy` the region may have, never above 70%. The strictest group of a region decides. One division gives the fewest servers, and more servers would only cost more. Keep the cheapest shape.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(shapes · groups) and the extra space is O(1).

Common mistake: Judging a region by the ping alone. The write path decides whether the second region helps.

**A CDN moves files, a region moves calls, and only the choice of home moves writes.**
