## Problem

**Answer each request from the copy that fits it, by its age, and keep the copies new with as few origin calls as the rules allow.**

```text
Input                             Output
10                                miss 40min/hi fetch
put /wait 40min 10 20 keep lang   hit 40min/hi
get 0 /wait lang=hi               miss 40min/ta fetch
get 4 /wait phone=7 lang=hi       stale 40min/hi refresh
get 5 /wait lang=ta               stale 40min/hi
put /wait 55min 10 20 keep lang   hit 55min/hi
get 10 /wait lang=hi              hit 40min/ta
get 12 /wait lang=hi
land 13
get 14 /wait lang=hi
get 14 /wait lang=ta
```

The Hindi copy is stored at 0. At 10 its age is `max_age`, so it is stale: the pilgrim gets it at once, and one refresh brings `55min` at 13.

## Understand The Problem

- `max_age` says how long a copy is good; `swr` says how long an old one may still be shown while a new one is on its way.
- `vary` names the headers that change the page. Too few give people the wrong page, too many empty the cache of its use.
- A refresh takes time, and the world of the cache can change until it lands.

> **Note:** The first request of a path is always a miss, so its response can teach the edge the `vary` list.

## Coming Up With The Solution

### Example 1: a refresh that comes too late

`max_age` 2, `swr` 3. Copy A is stored at 0. At 2 a request gets A and starts a refresh. At 6 A is too old: a miss stores copy B. At 7 the refresh for A lands with an answer the origin gave at 2. The cache now holds B, not A, so the answer is dropped.

**Why this example?** Storing it would show the page of second 2 to pilgrims who could already see the page of second 6.

### Brute force

Keep all copies ever made in a list and search it each time. With 2000 lines a request may look at 2000 copies, most of them dead.

### Optimal

Use a dictionary whose key is the path and the values of its `vary` headers. A copy holds its time, its response and a flag "refresh on its way". The function given to `refresh` remembers the copy itself; when it runs, it compares that copy with the one in the dictionary and stops if they differ.

## Writing The Solution

Make one `Edge`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) per call for h headers in vary and the extra space is O(copies).

Common mistake: Keeping the refresh flag by key and not by copy. Then an old refresh clears the flag of a newer copy, and a second refresh starts beside the first.

**Serve the old copy fast, renew it once, and let a refresh replace only the copy it set out for.**
