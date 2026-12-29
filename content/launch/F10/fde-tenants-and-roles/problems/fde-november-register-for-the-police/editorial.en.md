## The idea

An export passes many hands: a filter, a join, a kept file, a file name. The tenant can get lost in each of them, and an export is the worst place for it, because the file leaves the house. So `society` is not a filter at the end. It is a part of **every key**: of the rows, of the join and of the kept file.

## Step by step

**1. The rows.** `v.society === society` beside the month. The month is the first seven letters of `in`, since all times are written as Indian times. `new Date(...)` would give UTC, and put a visit of 1 December, 01:00, into November.

**2. The join.** `flats()` holds an A-101 for every society. A `Map` by the flat's number keeps the last one it saw, and a visitor of Tulip may stand beside an owner of Lotus. The table is filtered first; the flat's number is unique only after that.

**3. The kept file.** The report came from here: under `visits-2026-11.csv` the first society that asks fills the file for all. With the society in the name, each has its own. This holds for every cache: *what is in the answer must be in the key*.

**4. The month we are in.** Its sheet is true only at this moment, so it is not kept.

**5. The fields.** `Joshi, Kavita` without quotes is two columns, and every column after it is wrong.

## Common mistakes

- **Repairing the filter and testing with one society.** The kept file shows its fault only when a second one asks.
- **Leaving the old kept files.** After this repair the old name is never read again; at the customer you also delete those files.

## At the customer

Tell Lotus Park what happened, and also Tulip Heights: their data was in another's hands. That mail is part of the repair.

[[code-tabs]]
