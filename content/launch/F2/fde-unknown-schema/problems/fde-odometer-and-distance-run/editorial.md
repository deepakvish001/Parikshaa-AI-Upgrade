## Problem

**For each bus, compare the distance that the clerk typed with the distance that the odometer shows, and say how many sheets agree, differ or cannot be compared.**

## Understand The Problem

When the same fact is stored twice, the 2 copies drift apart. That is bad for the depot and good for you: you can measure how careful the typing was, bus by bus.

But a difference is not always a mistake. An odometer with 5 digits goes from 99999 to 0. `KM_IN - KM_OUT` is then negative, although the bus did nothing strange.

> **Note:** "Cannot be checked" is its own answer. Do not add it to "agrees", and do not add it to "differs".

## Coming Up With The Solution

**Why this example?** In sample 2 the odometer turns over on sheet 1: `30 - 99950` is -99920, and adding 100000 gives 80, just what was typed. Without this rule, an honest sheet shows the biggest gap of all.

Work on one sheet first. Its gap is `ABS(km_run - distance)`. A calculation with NULL gives NULL, so a sheet with a missing number gets a NULL gap without any extra test.

Then the counts are easy. `COUNT(gap)` is the checked sheets, `COUNT(*) - COUNT(gap)` the others, and `MAX(gap)` skips NULL. If all gaps are NULL, `MAX` is NULL too, as we want.

> **Note:** `ABS` goes around the whole difference, never around `km_in - km_out`. That would turn 80 km into 99920.

## Writing The Solution

The first tab keeps one gap for each sheet. The second uses `% 100000` for the odometer, and joins the checked sheets to the list of buses.

[[code-tabs]]

## Testing / Reflection

Try a bus that did not move, a distance typed too short, and a bus with no complete sheet.

**Time complexity:** `O(n log n)` for `n` sheets: one pass for the gaps, and a sort for the groups.

**Before you choose between 2 columns, count how often they disagree.**
