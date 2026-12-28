## Problem

**Simulate one server that always serves the waiting client with the least service so far, and report start times and final counters.**

```text
Input     Output
1         0 4 10 7 16
5 2 1 2   13 11
0 0 2 1
0 0 1 1
0 0 2 2
1 1 1 1
1 2 2 1
```

Client 1 comes with 0 and is raised to 4, the smallest waiting counter. From then on both clients take turns by their counters: starts 0, 4, 10 for client 0 and 7, 16 for client 1.

## Understand The Problem

- Arrivals up to this moment come before the choice.
- A client whose only request is running is not waiting.
- The raise happens only when a client starts to wait, and never goes down.

> **Note:** Real servers do not know the length of an answer. They add the reading first and then a little for every token written.

## Coming Up With The Solution

### Example 1: a client who was away

Counters are 20 for A and 24 for B, both waiting. C was away with counter 3 and sends five requests of cost 4. C is raised to 20. A goes first (smaller number), climbs to 26, then C goes, climbs to 24, and then B.

**Why this example?** Without the raise C would run all five requests first, ending at 23.

### Brute force

Search all requests at each event for the waiting clients. With 30,000 requests that is about a billion looks.

### Optimal

The smallest counter among the waiting clients is all that both rules ask for. A waiting client's counter stays fixed until it is chosen, so one heap entry per waiting client is always right. Pop it, add the cost, and push it again if more requests wait.

## Writing The Solution

Read the input, call `fair_turns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log m) and the extra space is O(n + m).

Common mistake: Taking the smallest counter over all clients. Idle ones have low counters too, and then nobody is ever raised.

**Count the service, serve the smallest, and let nobody save up idle time.**
