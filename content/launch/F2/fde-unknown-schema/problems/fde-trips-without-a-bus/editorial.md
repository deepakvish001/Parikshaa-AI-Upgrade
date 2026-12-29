## Problem

**Find the bus codes in the trips that no bus in the list has. Such rows are called orphans: children without a parent.**

## Understand The Problem

The depot's check is not wrong in its idea. It fails because of 1 row in another table: a bus that waits for its number has a NULL `FLT_NO`.

`buscd NOT IN ('B-12', 'B-15', NULL)` asks 3 questions joined by AND. The last one, `buscd <> NULL`, is never true. So the whole test is never true, for any trip.

> **Note:** A check that returns no rows has 2 meanings: "all is well" or "I am broken". Before you trust it, feed it a fault you know of, here `B-77`.

## Coming Up With The Solution

**Why this example?** Sample 1 has a bus with no number, and the orphan `B-77` that the foreman remembers. The old query is silent on it.

`NOT EXISTS` asks a safer question: is there a bus with this number? A NULL number matches nothing, so it changes nothing. A number on 2 buses is no trouble either, since we only ask whether one exists.

Then look at the other side. A trip with a NULL `buscd` also finds no bus, but it is not a wrong code; it is a missing one. We leave it out by name.

> **Note:** Do not repair capitals in this check. If `b-12` is stored, a later join will lose its trips, and the customer must know.

## Writing The Solution

The first tab uses `NOT EXISTS`, the second a `LEFT JOIN`, and the third the old query with the NULLs removed.

[[code-tabs]]

## Testing / Reflection

Try an empty list of buses, a code in small letters, and an old trip that was typed last.

**Time complexity:** with `T` trips and `B` buses, `O(T log B)` when `FLT_NO` has an index, plus the grouping. Without one, up to `O(T · B)`.

**Run this check on every pair of tables you plan to join, before you join them.**
