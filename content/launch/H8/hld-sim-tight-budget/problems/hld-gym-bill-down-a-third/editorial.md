## Problem

**Bring the bill of today's design down to two thirds, with few changes and no broken promise.**

```text
Input
2
{"busy_hours": 6, "busy_rate": 2000, "quiet_rate": 300, "server_rps": 500, "gb_a_day": 40, "kept_days": 100, "opens": 1000, "ages": [[0, 0], [7, 60], [30, 90]], "slow_percent": 40, "backup_days": 7, "lose_hours": 6, "server_hour": 5, "cold_gb": 1, "hot_gb": 6, "fetch": 2, "backup_price": 50, "now": {"busy_servers": 8, "quiet_servers": 8, "hot_days": 100, "backup_every": 6}, "max_changes": 2}
{"busy_hours": 6, "busy_rate": 2000, "quiet_rate": 300, "server_rps": 500, "gb_a_day": 10, "kept_days": 100, "opens": 1000, "ages": [[0, 0], [7, 60], [30, 90]], "slow_percent": 40, "backup_days": 7, "lose_hours": 6, "server_hour": 5, "cold_gb": 1, "hot_gb": 6, "fetch": 2, "backup_price": 50, "now": {"busy_servers": 8, "quiet_servers": 2, "hot_days": 100, "backup_every": 6}, "max_changes": 1}

Output
{"busy_servers": 8, "quiet_servers": 2, "hot_days": 7, "backup_every": 6}
door:ok photos:ok backups:ok changes:ok cost:ok
null
no design
```

Servers that run all night and old photos on fast disk are the waste; both can go.

## Understand The Problem

- The quiet hours are most of the day, so an idle server at night costs more than one at the peak.
- Slow opens have a price as well as a promise.
- A backup is kept for days. Taking it more often than promised only fills the store.

> **Note:** Today's design keeps its promises. So every change starts from something that works.

## Coming Up With The Solution

### Example 1: a change that saves less than it seems

Say 20 days move from fast to slow disk, and that saves 900. The same move makes 50 thousand more opens slow, at 12 a thousand: 600. The true saving is 300, so another number may deserve the change.

**Why this example?** A price list has more than one line. Count what the change adds as well as what it removes.

### Brute force

Trying all four ranges means over 2 billion designs.

### Optimal

Each promise looks at one part of the design, and the bill is a sum of parts. So the four can be judged apart. For the servers the best value is the fewest that carry the load with one lost. For backups it is `lose_hours`. For photos try each row of `ages`, because a value between two rows is only dearer. Then sort the four savings and take the biggest `max_changes`. If that is not enough, nothing is.

## Writing The Solution

Read the input, call `trim`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows of ages) and the extra space is O(1).

Common mistake: Cutting the first thing that looks idle. The spare server looks idle too, and it is there for the evening when another one dies.

**Before you cut, ask of every part what it promises; what no promise needs is waste.**
