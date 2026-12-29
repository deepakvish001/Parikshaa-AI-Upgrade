## Problem

**Choose the running servers, the way the log travels and the snapshots so that each disaster on the list stays within its loss and its time, at a price the bank can pay.**

```text
Input
2
{"servers": 4, "start_min": 5, "load_min": 40, "replay": 10, "send_min": 1, "own_ms": 6, "trip_ms": 20, "limit_ms": 15, "server_price": 200, "ship_price": 1, "snap_price": 80, "sync_price": 900, "budget": 1050, "disasters": [{"kind": "region", "minutes": 5, "loss_min": 16, "back_min": 12}, {"kind": "garbled", "minutes": 30, "loss_min": 400, "back_min": 90}]}
{"servers": 4, "start_min": 5, "load_min": 40, "replay": 10, "send_min": 1, "own_ms": 6, "trip_ms": 20, "limit_ms": 15, "server_price": 200, "ship_price": 1, "snap_price": 80, "sync_price": 900, "budget": 900, "disasters": [{"kind": "region", "minutes": 5, "loss_min": 16, "back_min": 12}, {"kind": "garbled", "minutes": 30, "loss_min": 400, "back_min": 90}]}

Output
{"standby": 3, "sync": 0, "ship_min": 15, "snap_h": 6}
loss:ok back:ok entry:ok cost:ok
null
no design
```

Three running servers, a shipment every 15 minutes and a snapshot every 6 hours. A lost region costs 16 minutes of entries, and the bank is back after 11.5 minutes.

## Understand The Problem

- Loss is about how old the newest good copy is. Time to be back is about how much is ready.
- Waiting for the other region loses nothing, but each entry gets slower and a cut link stops the bank.
- Without running servers, the snapshots also decide how long the replay takes.

> **Note:** Several disasters of a kind may be on the list, each with its own limits. All must hold.

## Coming Up With The Solution

### Example 1: one server or more shipments

Say 9 minutes are left after a region is noticed as lost, one server is missing and starts in 5, and the log replays at 4 times speed. The last 4 minutes can replay 16 minutes of log. So `ship_min` is at most 16, even if the bank could bear losing 30 minutes.

**Why this example?** The number of servers and the shipping pull on each other. A server more would allow rarer shipments.

### Brute force

13 times 2 times 60 times 48 designs, 74880 in all, each run through the whole list.

### Optimal

For each of the 26 pairs of sync and standby, start with the rarest shipping and the rarest snapshots. Each region disaster lowers the shipping by its loss. Its time lowers the shipping when servers are running, and the snapshots when none is. Each garbled disaster lowers the snapshots. What remains is the cheapest design of this pair. Check it, and keep the cheapest pair.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(standby · disasters) per case and the extra space is O(1).

Common mistake: Planning only for a lost region. The standby holds the same garbled passbook a moment later, and without a fresh snapshot the bank loses days.

**Go through the disasters one by one and ask what is still good, how old it is and what is already running.**
