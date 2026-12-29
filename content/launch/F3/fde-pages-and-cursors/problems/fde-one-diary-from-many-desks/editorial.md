## Problem

**Merge the desks' moves by the moment they happened, and ask for as few pages as the rule allows.**

```text
Input
1
{"need": 9, "desks": [{"name": "coins", "pages": [[{"at": "2026-03-02T09:30:00+05:30", "object": "C-12"}, {"at": "2026-03-02T11:00:00+05:30", "object": "C-3"}]]}, {"name": "photos", "pages": [[{"at": "2026-03-02T09:30:00+05:30", "object": "P-8"}, {"at": "2026-03-02T10:15:00+05:30", "object": "P-1"}]]}]}

Output
{"diary": [["coins", "C-12"], ["photos", "P-8"], ["photos", "P-1"], ["coins", "C-3"]], "pages": [1, 1]}
```

At 09:30 both desks have a move, and coins stands first. Then P-1 at 10:15 and C-3 at 11:00 follow, and nothing is left.

## Understand The Problem

- The next move is always the first unused one of some desk.
- An empty page says nothing about a desk; only `next` does.
- After the last wanted move nobody is asked, even if a desk's hand is empty.

> **Note:** Without the zone in the text this could not be solved. Ask for times with their distance from UTC on the first day.

## Coming Up With The Solution

### Example 1: coins at 09:40+05:30, London at 04:05Z, a desk in New York at 03:40-05:00

In UTC these are 04:10, 04:05 and 08:40, so London comes first, then coins, then New York. As texts the order would be New York, London, coins.

**Why this example?** London before coins is right even as text. Such a comparison can be right many times before it is wrong.

### Brute force

Fetch all pages of all desks and sort. The diary comes out right, but for ten lines the desks send their whole history.

### Optimal

For each desk hold its unused moves, and put the first of them into a heap as (moment, place of the desk). Take the smallest, write it down, and refill only that desk, and only when another move is wanted. With `d` desks each move costs `log d`.

## Writing The Solution

Read the input, call `first_moves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log d) per case, m moves fetched, d desks and the extra space is O(d) pages held.

Common mistake: Refilling right after taking a move. It seems the same, but the last move of the diary then fetches a page that nobody reads.

**Look at one move of each desk, and be lazy about the rest.**
