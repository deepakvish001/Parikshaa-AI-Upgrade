## Problem

**For every complaint, name the last real change of that setting before it came in.**

## Understand The Problem

The newest row in the log is rarely the answer. It may be the nightly copy, which changed nothing, or the repair that a colleague made after the complaint. Farhan would be calling the customer with the wrong name.

> **Note:** A log says "a row was written". Whether something changed is a second question, and here only the two value columns answer it.

## Coming Up With The Solution

Follow complaint 71, received at 11:05 on 9 August. **Why this example?** Its log has a real change, a copy, another setting and a later repair, one of each. Remove the copy because no equals no, the row for the other setting, and the repair at 11:30. The change by shop-Kota on 2 August is left.

A comparison with NULL needs care. When a setting gets its first value, `old_value` is NULL, and `old_value <> new_value` gives NULL, not true. `IS NOT` treats NULL as a value and says yes.

## Writing The Solution

A subquery picks one `log_id` for each complaint, sorted by time and then by `log_id`. The outer `LEFT JOIN` keeps complaints that found nothing.

[[code-tabs]]

## Testing / Reflection

Test a first value, a cleared value, two changes in one second, and a change in the second of the complaint. Also give the log late rows with large IDs. **Time complexity:** `O(C * L)` for `C` complaints and `L` log rows; an index on account, setting and time makes each lookup short.
