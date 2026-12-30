## Problem

**Let the crowd in at a speed that keeps the wait short and the stalls free, and rent just enough servers for the busiest minute.**

```text
Input
2
{"arrivals": [3000, 1200, 600, 300], "stay": 3, "inside_calls": 40, "wait_calls": 4, "server_rpm": 12000, "wait_limit": 8, "inside_max": 2500, "price": 20, "budget": 160}
{"arrivals": [3000, 1200, 600, 300], "stay": 3, "inside_calls": 40, "wait_calls": 4, "server_rpm": 12000, "wait_limit": 4, "inside_max": 2000, "price": 20, "budget": 10000}

Output
{"admit": 437, "servers": 7}
wait:ok inside:ok servers:ok cost:ok
null
no design
```

Letting 437 people in each minute keeps the longest wait at 8 minutes with 7 servers; letting in 833 would need 12.

## Understand The Problem

- A flash rush is too short for scaling: by the time a new server is ready, the stalls are gone.
- The waiting room turns one high wave into a long flat one.
- The line is not free. Every open page asks again and again whether it is its turn.

> **Note:** `servers` changes nothing in the line. So the rush has to be played once for each `admit`, not once for each pair.

## Coming Up With The Solution

### Example 1: the two ends

Say 2000 people come in minute 0 and 1000 in each of the next 4 minutes. `stay` is 1, a person inside makes 30 calls a minute and a waiting one 10. With `admit` 2000 minute 0 has 60000 calls. With `admit` 200 the line grows to 5000 people, and minute 4 has 56000. With `admit` 1000 no minute has more than 40000.

**Why this example?** The slow end pays for the line and the fast end for the crowd inside. The cheapest speed often lies between them, and that depends on the calls of each.

### Brute force

Try every pair of the two numbers. That is 2000 times 500 rushes, a million, and each has many minutes.

### Optimal

Take each `admit` in turn. Play the rush with it and note the longest wait, the most people inside and the highest load. If the first two hold, the load gives the fewest servers: divide by 80% of one server and round up. Keep the smallest fleet of all, and compare its price with the budget at the end.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(admit · minutes) and the extra space is O(minutes).

Common mistake: Picking the slowest speed that still keeps the promise about the wait. It looks careful, but it makes the line as long as it can be.

**Make the crowd wait outside, but count what the waiting itself costs.**
