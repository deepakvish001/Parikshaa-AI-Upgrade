## Problem

**List the feed and day pairs that should have a good file and have none.**

## Understand The Problem

The report did not fail, it was only lower. Data that never came gives no error and no row. The only way to see it is to compare with a list of what should be there, and that list is not in the database: we make it.

> **Note:** A file with 0 rows did come. A quiet day and a lost file must not look the same on Rukhsana's list.

## Coming Up With The Solution

Check 1 to 3 March for P1, whose `stop_dt` is NULL and which was shut on 1 March. It sent a `BAD` file and then an `OK` one for 3 March. **Why this example?** Nobody at all sent a file for 2 March, so the files do not even mention that day.

The expected list for P1 is 2 and 3 March. For 3 March there are 2 files and 1 is `OK`: fine. For 2 March there are 0 files: `NO FILE`. Had we taken the days from `file_in`, 2 March would not exist for us.

## Writing The Solution

The recursive CTE counts the days. `COALESCE(f.stop_dt, days.d)` makes an open end always far enough. After the `LEFT JOIN`, `COUNT(i.file_id)` tells nothing came from something bad came, and `HAVING` keeps only groups without an `OK`.

[[code-tabs]]

## Testing / Reflection

Check a range of 1 day, a leap day, and a file that came days later for the right `biz_dt`. **Time complexity:** `O(f · d)` pairs for `f` feeds and `d` days, plus one join to the files. Run it before the monthly report, not after.
