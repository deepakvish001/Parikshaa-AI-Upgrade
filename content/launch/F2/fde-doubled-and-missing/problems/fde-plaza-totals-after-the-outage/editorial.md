## Problem

**Count each real crossing once, however many times the machine sent it.**

## Understand The Problem

The whole problem is one question: when are 2 rows the same event? `row_id` is new for each copy, so it cannot tell. Looking alike is not proof either, because 2 lanes can produce rows that look alike.

> **Note:** Ask the people who own the machine. The restart of the counter is not written in any column; Joseph had to say it.

## Coming Up With The Solution

Take 4 rows of plaza P1: event 5 at 23:59:58, event 6 at 23:59:58, event 5 at 23:59:58 again, and event 5 at 04:45:00 the next day. **Why this example?** It has a true copy, 2 lanes in 1 second and a restarted counter.

By `evt_no` alone the last row would go, though it is a new vehicle. By time and toll alone, events 5 and 6 would melt into 1. With plaza, number and crossing time together there are 3 events and 1 copy, which is what happened on the road.

## Writing The Solution

The first step groups by the 3 key columns. Every copy has the same toll, so `MAX(toll_ps)` is just that toll. The second step groups the events by day; `n_rows - 1` rows of each were extra. The day comes from `crossed_at`, not from `recv_at`.

[[code-tabs]]

## Testing / Reflection

Check that `crossings + copies` equals the number of rows in the table: that one sum convinces Joseph faster than any query. **Time complexity:** `O(n log n)` for grouping `n` rows. Later, make the 3 columns a unique key, so that copies never get in.
