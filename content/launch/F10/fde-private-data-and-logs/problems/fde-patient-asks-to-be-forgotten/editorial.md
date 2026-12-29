## Problem

**Do one night of a deletion over many stores, so that no copying job can undo it.**

```text
Input
1
{"patient": "LP-88", "today": "2026-11-30", "nights": 4, "stores": [["search", [{"id": "R1", "people": ["LP-88"], "keep_until": null}]], ["booking", [{"id": "B1", "people": ["LP-88"], "keep_until": null}]], ["reports", [{"id": "R1", "people": ["LP-88"], "keep_until": null}, {"id": "T1", "people": ["LP-88"], "keep_until": "2030-03-31"}]]], "copies": [["booking", "reports"], ["reports", "search"]], "busy": [{"night": 1, "store": "reports", "after": 0}]}

Output
{"came_back": 1, "left": {"booking": [], "reports": [["T1", []]], "search": [["T1", []]]}, "nights": [{"busy": ["reports"], "clean": ["booking"], "waiting": ["search"]}, {"busy": [], "clean": ["booking", "reports", "search"], "waiting": []}], "work": 5}
```

`reports` is silent in the first night, so `search` is not touched, although it would answer. One record comes back into it, as the rule foresees. In the second night the order is `booking`, `reports`, `search`.

## Understand The Problem

- Waiting is passed on: what stands behind a waiting store waits too.
- `blank` keeps the record for the others, or for the law.
- The function remembers nothing from last night; `find` tells it what is left.

> **Note:** Backups are the store that no job reaches. Labs keep a list of the forgotten, and use it after every restore.

## Coming Up With The Solution

### Example 1: four stores in a line

A goes to B, B to C, C to D, and B is busy. A is clean. B breaks off after one delete. C waits for B. D's source C is not busy, but it is not clean either, so D waits as well. Only B and those behind it are left for tomorrow.

**Why this example?** The store that would go wrong is two steps away from the one that failed.

### Brute force

Walk over all stores again and again and settle those whose sources are settled. It ends with the same three lists after as many rounds as the longest line of copies.

### Optimal

Settle each store once, and its sources first, by a function that calls itself and remembers its answers. A source that is not clean means waiting. Otherwise do the records inside one `try`, and let a `Busy` anywhere change the store's end.

## Writing The Solution

Read the input, call `forget_tonight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s + c + r) per night and the extra space is O(s + c).

Common mistake: Emptying the copies because they answer today. They are full again in the morning, and the patient has a letter saying that she was deleted.

**Clean the spring first, then the river.**
