## Problem

**Read all pages in spite of some failures, and count the late extinguishers of each pump, or say clearly that the list is not complete.**

```text
Input
1
{"day": "2026-05-01", "pages": {"first": [{"status": 200, "items": [{"id": "E-1", "site": "Airport", "version": 3, "test_by": "2026-04-30"}, {"id": "E-2", "site": "Airport", "version": 1, "test_by": "2026-05-01"}], "next": "m7"}], "m7": [{"status": 503}, {"status": 429, "retry_after": 20}, {"status": 200, "items": [{"id": "E-3", "site": "Old Port", "version": 5, "test_by": null}, {"id": "E-1", "site": "Airport", "version": 3, "test_by": "2026-04-30"}], "next": null}]}}

Output
{"answer": {"due": {"Airport": 1, "Old Port": 1}, "state": "done"}, "calls": 4, "waits": [1, 20]}
```

In sample 1 the second page comes at its third try, after waits of 1 and 20 seconds. One extinguisher is due at each of the two sites.

## Understand The Problem

- Tries belong to one page. After a good page they begin at zero.
- The highest version decides everything: the site, the date and whether it is scrapped.
- `test_by` equal to `day` is still in time.

> **Note:** In the interview, say aloud why you return no table. "Too low looks safe" is worth more than one more feature.

## Coming Up With The Solution

### Example 1: a page that fails, a new beginning, and an item that has gone

The first page holds `E-1`. The next mark gives 410. Forget `E-1`, ask for the first page again: now it holds `E-2` and is the last. The table has `E-2` alone. Keeping `E-1` would report a thing that the firm took away.

**Why this example?** It shows what "begin again" has to clear, and what it must not: the count of beginnings.

### Brute force

Put all rows of all pages into one list and search it for the newest row of each id. With 2000 rows that is 4 million looks, while a dict needs one look for each row.

### Optimal

One loop holds the mark, the tries for this page and whether there was a new beginning. A good page updates the dict of newest items and resets the tries. When `next` is `None`, leave the loop and count. Every other way out returns `stopped`.

## Writing The Solution

Read the input, call `due_by_site`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(i) for i items read, and one step for each call and the extra space is O(i).

Common mistake: Filtering while reading. A scrapped item that is dropped at once leaves the way free for its older version.

**Read all, then judge; and if you could not read all, say that and nothing more.**
