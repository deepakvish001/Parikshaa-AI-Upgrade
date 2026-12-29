## Problem

**Show the 3 old counts of "active members" next to the one everybody agreed on, for each gym.**

## Understand The Problem

Nobody at the meeting was lying. One owner counted payments, one counted visits, and the agency counted phones. So we do not look for the right number. We write each meaning as a condition and count all of them over the same people.

> **Note:** Write the agreed rule in one sentence and have it accepted before you write SQL. Then the query is only its translation.

## Coming Up With The Solution

Three facts sit in the member's own row. The visit sits in `door_log`, which can have 40 rows for one person, or none.

**Why this example?** In sample 2, member 201 swiped twice in June. If we join the raw log, that member turns into 2 rows, and `paid`, `came` and `used_app` all become too big, even though the mistake was made only at the door.

So we first shrink the log to 1 row per person who came in June. Then the LEFT JOIN cannot multiply anybody, and members who never came stay in the table.

## Writing The Solution

One `COUNT(CASE ...)` for each meaning keeps all 4 rules visible, one below the other. A NULL date makes the condition unknown, so it is not counted.

[[code-tabs]]

## Testing / Reflection

Test a swipe on 30 June in the evening, a refused swipe, a day pass and a gym where everything is 0. **Time complexity:** one pass over the log and one over the members, about `O(S + M)` plus the grouping.

At the customer, keep the old numbers in the report for a month or two. People let go of their number when they can see why it differs.
