## Problem

**Show the 3 best sources of each gym and put all the rest in one line, so that the lines add up to the gym's total.**

## Understand The Problem

A plain "top 3" throws away rows without a word. That is what the owner noticed. The rest has two parts: small sources, and rows where nobody asked the new member anything. The second part is often the biggest, and the agency should not be able to hide it behind the word "others" in 2nd place.

> **Note:** Give every list with a limit a control: the sum of its lines must equal the count of the raw rows.

## Coming Up With The Solution

**Why this example?** In sample 2, Aundh has 3 friend rows typed in 3 ways. Without cleaning, each of them is a source with 1 joining. The 2 rows with others would then win place 1, and `friend` would look weak.

The steps:

1. Clean the text, then group by gym and source.
2. Rank the real sources with `ROW_NUMBER` and the full tie-break: count, fee, name.
3. Set the place to 4 for sources that say nothing, and for every place above 3.
4. Group by gym and place, and add up.

`RANK` is not safe here: 2 sources with the same count would share a place, and the last grouping would mix them into one line.

## Writing The Solution

`MIN(4, ...)` with two arguments is SQLite's smaller-of-two function, not the aggregate.

[[code-tabs]]

## Testing / Reflection

Test a gym with exactly 3 sources (no last line), a gym where nobody was asked, and ties. **Time complexity:** `O(N log N)` for grouping `N` rows; ranking works only on the few groups.
