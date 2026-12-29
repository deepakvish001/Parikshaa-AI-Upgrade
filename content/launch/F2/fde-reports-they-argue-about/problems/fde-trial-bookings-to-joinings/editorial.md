## Problem

**Count people, not events, along click, booking, trial and joining, where every step can repeat or be taken back.**

## Understand The Problem

140 is the number of `'BOOK'` rows. 60 is the number of people. Neither helps with payment until 3 things are settled: whose person it is, which booking a visit stands on, and whose joining it is.

Each of the 5 rules answers a real quarrel. Without rule 2, old members who click on a reel out of curiosity turn into the agency's success.

> **Note:** Read such rules aloud with 1 invented person, for example "she cancelled on Sunday and came on Monday anyway". If the 2 sides give different answers, the rule is not finished.

## Coming Up With The Solution

**Why this example?** Person 80 in sample 2 has a click, a booking, a visit and a joining, each after the other. A query that only checks the steps counts 1 joining. But the booking was cancelled, so the visit stands on nothing.

The steps:

1. Take the first click with `ROW_NUMBER`.
2. Keep later events and number them. Time ties are solved here, once.
3. Carry 2 running values along: position of the last `'BOOK'` and of the last `'CANCEL'`.
4. The earliest `'CAME'` where the booking is newer is the person's visit.
5. Look for a `'JOIN'` after it, inside 30 days.
6. Now there is 1 row per person: join to `campaigns` and add up.

Why is the earliest good visit enough for rule 5? Whatever is after a later one is also after the first.

## Writing The Solution

The limit is a full date and time. The bare date would lose the whole last day.

[[code-tabs]]

## Testing / Reflection

Test the same minute, a joining before the visit, and exactly 30 days. **Time complexity:** `O(E log E)` for `E` events, by sorting inside each person.
