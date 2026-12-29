## Problem

**Add up how long the requests stayed in each waiting step.**

## Understand The Problem

A log row says when a step began. Nothing says when it ended; that is written in the next row of the same request, or nowhere yet.

> **Note:** Leaving out the open requests makes the report look better than the truth: those stuck the longest are exactly the ones without a next row. Tell Shalini that they are in, up to now.

## Coming Up With The Solution

Take a request asked at 08:00 on 10 May, dropped at 09:00, taken up for a survey on 18 May. **Why this example?** If you remove the `'dropped'` row at once, because its time is not wanted, then `'asked'` runs on to 18 May: eight days of waiting that nobody waited. The row is needed as an **end**, and only then may it go.

Planned visits are the other way round. A visit booked for tomorrow must not end today's stay, so these rows go before anything else. The order is: planned rows out, next row, ended steps out, sum.

## Writing The Solution

`LEAD(moved_at, 1, now_at)` gives each end. The difference of `strftime('%s', …)` is a whole number of seconds. `julianday` gives a fraction, and cutting it can lose a minute.

[[code-tabs]]

## Testing / Reflection

Test a request that comes back to a step (it is one request, with two stays), two rows in one minute, and a row at exactly `now_at`. Check the sum: all minutes together equal each request's life without its ended time. **Time complexity:** `O(N log N)` for `N` rows.
