## Problem

**Cover a quiet night, a busy market and a few harvest days with three sorts of servers, for the smallest bill, and never be short.**

```text
Input
2
{"kinds": [[25, [2, 2, 2, 2, 2, 3, 6, 8, 8, 8, 8, 8, 6, 6, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2]], [5, [2, 2, 2, 2, 2, 5, 12, 15, 15, 15, 14, 14, 12, 10, 6, 4, 3, 3, 3, 3, 2, 2, 2, 2]]], "open": 6, "close": 14, "full_price": 100, "market_price": 50, "hour_price": 10, "full_deposit": 40, "market_deposit": 20, "spare": 7, "cash": 300, "budget": 19500}
{"kinds": [[25, [2, 2, 2, 2, 2, 3, 6, 8, 8, 8, 8, 8, 6, 6, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2]], [5, [2, 2, 2, 2, 2, 5, 12, 15, 15, 15, 14, 14, 12, 10, 6, 4, 3, 3, 3, 3, 2, 2, 2, 2]]], "open": 6, "close": 14, "full_price": 100, "market_price": 50, "hour_price": 10, "full_deposit": 40, "market_deposit": 20, "spare": 7, "cash": 150, "budget": 100000}

Output
{"full": 3, "market": 5}
never_short:ok deposit:ok cost:ok
null
no design
```

3 full contracts run the night, 5 market contracts the ordinary morning, and the harvest peak is rented by the hour.

## Understand The Problem

- A contract is cheap by the hour, but it is paid while it sleeps.
- A server by the hour is dear, but it costs nothing when it is not needed.
- The pool by the hour has an end. On the busiest day everybody else wants it too.

> **Note:** The two contracts help each other in the market hours. A full contract makes a market contract less useful, so they cannot be counted one after the other.

## Coming Up With The Solution

### Example 1: is one more contract worth it?

A market contract costs 50 a day and an hour 10. It pays from more than 5 busy hours a day. Say the 4th server is wanted in 7 market hours: a contract saves 20 a day. The 9th is wanted in 2 hours: by the hour it costs 20, the contract 50.

**Why this example?** So the lowest servers of the day belong on contracts and the top of the peak is rented by the hour, as far as the pool goes.

### Brute force

Play the season for each of the 90,601 mixes. With 4 kinds of day that is 96 hours each, and too slow.

### Optimal

Hours outside the market see only `full`, hours inside see only `full + market`. So make two tables, one for each group: for `k` running servers, how many extra server-hours does the season have? Then the bill of a mix is one look into each table and a short sum. Start `full` and `market` where `spare` is enough, stop where the cash ends, and keep the cheapest.

## Writing The Solution

Read the input, call `mix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(full · market + hours · full) and the extra space is O(full).

Common mistake: Buying contracts for the average hour or for the peak. The average leaves the harvest days short, and the peak pays for servers that sleep on most days.

**Reserve what is always busy, rent the peak by the hour, and check that the hours are really there to rent.**
