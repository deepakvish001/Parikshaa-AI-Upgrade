## Problem

**For each of the 3 route tables, show its size, its latest change, and how many recent trips drive on a route that it knows.**

## Understand The Problem

An old database keeps its dead. Somebody makes a copy "to be safe", somebody starts a new version and stops halfway, and nobody drops anything. If you pick by name, you may build on a table that died in 2011.

3 signs help, from weak to strong:

- The name: worth almost nothing.
- The date of the last change: better, but one copy program stamps all rows.
- The daily work: trips typed this month can only use routes that exist now.

> **Note:** Measure "recent" from the latest trip, not from today. A copy of a database may be weeks old, and then today's date finds nothing.

## Coming Up With The Solution

**Why this example?** In sample 1, `RT_MST_NEW` has the newest name and the newest date, and it knows only 1 of 3 trips. `RT_MST` knows them all.

Take one table. `COUNT(*)` and `MAX(upd_on)` with no `GROUP BY` always give 1 row, for an empty table too: 0 and NULL. For the trips, ask a yes or no question: is this route in the table? `IN` does not care that a route is on 2 rows.

Then write the same for the other 2 tables, and stack the answers.

> **Note:** If we stack the tables first and group by name, an empty table has no row to group and drops out. The second tab brings it back with a fixed list of names.

## Writing The Solution

The first tab writes 3 small queries. The second stacks the lists, and joins the trips to different routes only.

[[code-tabs]]

## Testing / Reflection

Try an empty table, a trip exactly 29 and 30 days before the latest, and old trips on dead routes.

**Time complexity:** with `T` trips and `R` route rows, `O(T log R + R log R)`: one pass to find the latest day, and one lookup for each recent trip.

**Do not ask which table is called new. Ask which one the daily work agrees with, and show the customer the number.**
