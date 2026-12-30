## Problem

**Choose how many servers stand in each zone so that the peak with all zones up, the peak without a zone, the answer time and the budget all hold.**

```text
Input
2
{"calls": 3000, "server_rps": 1000, "price": {"a": 20, "b": 22, "c": 30}, "zone_fee": 10, "ms": {"a": 4, "b": 6, "c": 5}, "limit_ms": 6, "budget": 175}
{"calls": 3000, "server_rps": 1000, "price": {"a": 20, "b": 22, "c": 30}, "zone_fee": 10, "ms": {"a": 4, "b": 6, "c": 5}, "limit_ms": 6, "budget": 170}

Output
{"a": 2, "b": 2, "c": 2}
normal:ok zone_lost:ok answer_ms:ok cost:ok
null
no design
```

Two servers in each zone make six, so each is 50% busy. A lost zone leaves four at 75%, and the price is 174.

## Understand The Problem

- The number of servers left matters, not the number of zones left.
- The fee is paid for a zone as soon as it has a server.
- The mean time pulls towards the near zones, the price towards the cheap ones.

> **Note:** Empty zones are allowed. Two full zones are a real answer when the third is dear.

## Coming Up With The Solution

### Example 1: five servers must survive

Say 5 servers must survive any loss. Two zones need 5 and 5, which is 10. Three zones can do with 3, 3 and 2: losing a zone of 3 leaves exactly 5. That is 8 servers, but one more fee.

**Why this example?** Two servers are saved and one fee is added, so the prices decide, not a rule of thumb.

### Brute force

Three loops over 0 to 40 make 68921 designs a case, each of them simulated with fractions. With 50 cases this is far too slow.

### Optimal

Compute two numbers first: servers for the peak with all zones up, and servers that must survive a loss. Then loop over a and b. The full board, the loss of a and the loss of b each give a smallest c. The mean time may ask for more in c when that zone is quicker than the limit. Take the smallest c that fits and remember the cheapest design.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(41²) per case and the extra space is O(1).

Common mistake: Giving all zones the same number. It looks fair, but it pays for a dear or slow zone as much as for a good one.

**Size what survives, not what stands there while all is well.**
