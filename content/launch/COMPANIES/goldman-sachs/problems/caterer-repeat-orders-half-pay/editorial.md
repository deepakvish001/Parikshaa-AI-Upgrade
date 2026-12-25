## Problem

**Reach the target money with the fewest orders, when repeat orders pay half each time.**

```text
Input    Output
4 2 80   4
0 4
6 20
30 50
5 3
```

After 4 and 20 the second client still gives 10. That takes the money to 36, which opens the client who needs 30 and pays 50. The total is 86 after four orders.

## Understand The Problem

- `need[i]` is only a condition; the money is not spent.
- The same client gives `pay`, then half of it, then half again, until it becomes 0.
- The answer is `-1` when nothing open can add money and the target is still far.

> **Note:** Treating each client as a single order gives a wrong answer on the first sample.

## Coming Up With The Solution

### Example 1: two clients and one locked door

Take money 0, target 30, clients (need 0, pay 8) and (need 12, pay 10). Take 8, money 8. The second is closed, so take the half, 4, and the money is 12. Now 10 is open, money 22. The largest open profit is 5, the half of 10, money 27. Then 2 from the first gives 29, and the next profit, again 2, the half of 5, gives 31. That is six orders.

**Why this example?** It shows that the halves of different clients mix, so a heap is needed.

### Brute force

Search every possible order of choices and stop at the first that reaches the target. The number of orders of choices grows exponentially.

### Optimal

An open client never closes. So taking the largest open profit now can only open more, and a larger profit is never worse later. Sort clients by need. Before each order push all newly open profits into a max heap. Pop the top, add it, and push its half if it is above 0. Each client is popped at most 30 times.

## Writing The Solution

Read the input, call `fewestOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:caterer-repeat-orders-half-pay-run]]

The time complexity is O((n + s) log n), s is the number of orders done, at most 30n and the extra space is O(n).

Common mistake: repeating one client to the end without checking the other open profits.

**When money only grows, unlock into a heap and take the top.**
