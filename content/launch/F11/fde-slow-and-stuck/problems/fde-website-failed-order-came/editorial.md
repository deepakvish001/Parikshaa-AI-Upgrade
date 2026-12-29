## Problem

**Save an order only when the website will still hear the answer, and leave no trace of the others.**

```text
Input
1
{"usual": 6, "most": 30, "save": 1, "back": 1, "requests": [{"id": 100, "at": 0, "until": 10, "paper": [2, "yes"], "press": [3, "yes"]}]}

Output
{"late": [], "left": [], "refused": [], "saved": [[100, 7]]}
```

The two holds take 5 seconds, saving 1 and the way back 1. The answer arrives at 7 of 10.

## Understand The Problem

- The limit of a call belongs to the one who waits, not to the system that is asked.
- `until - back - save` is the last second at which saving may begin. Both holds must be done by then.
- A timeout is not a no. The other side may have done its part, and only its answer was lost.
- A refusal at once is a service: the customer knows it now, and the next request is still young.

> **Note:** The refused customer sees the same word "failed" as before. The difference is that now it is true.

## Coming Up With The Solution

### Example 1: a request with `until` 20, `save` 2, `back` 1, taken at second 9

Saving may begin at 17 at the latest. The paper gets 8 seconds and says yes after 3, at 12. The press gets 5. It says nothing until 17: timeout. Undo the press, undo the paper, refuse at 17.

**Why this example?** The second limit is 5 and not 8, because the first hold has used 3.

### Brute force

Give everybody 30 seconds and save whatever comes back. Each slow evening turns one customer into two or three orders, and the line behind grows until every request in it is older than the website's patience.

### Optimal

For each request work out the last second for saving. If less than `usual` is left, refuse. Before each hold take the smaller of `most` and what is left until that second, by the clock as it is now. Note each hold that was or may have been made. Save after two yes, else undo the notes and refuse.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case, at most two questions for each request and the extra space is O(1).

Common mistake: Shorter fixed limits, such as 5 seconds each. They look safe, but a request that has already waited 6 seconds in the line has only 4 in all.

**Ask first how long your caller still listens, and spend no second more.**
