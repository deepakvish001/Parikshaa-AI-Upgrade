## Problem

**Share a fixed number of workers between services so that the slow ones cannot take what the others need.**

```text
Input            Output
13               d1 run
4 2              d2 run
darshan 1 3 2    d3 run
rooms 1 3 1      d4 wait
new d1 darshan   r1 run
new d2 darshan   r2 wait
new d3 darshan   r3 refused
new d4 darshan   d1 done d4
new r1 rooms     r1 done r2
new r2 rooms     d2 done
new r3 rooms
end d1
end r1
end d2
```

`darshan` stops at 3 pages, so one worker is there when `r1` comes. After `d1` ends, `d4` may start; after `d2` ends, nobody is waiting.

## Understand The Problem

- `most` is a wall around one service. `keep` is a promise to one service, and it binds all the others.
- An idle worker is not always free: it may be held for a page that has not come yet.
- Each service has its own line, so a long queue for `darshan` never refuses a page of `prasad`.

> **Note:** The program does not know which service is slow. A slow one is simply one whose pages do not end.

## Coming Up With The Solution

### Example 1: a held worker

Take 3 workers; `a` with `keep` 0 and `most` 3, `b` with `keep` 1 and `most` 3. Two pages of `a` run: the claims are 2 and 1, together 3. A third page of `a` would make them 3 and 1, so it waits. A page of `b` changes its claim from 1 to 1, so it runs.

**Why this example?** One worker was idle when the third page of `a` came. A plain count of idle workers would have given it away.

### Brute force

Keep all pages in one list and count again for each decision. After 3000 lines each decision walks through up to 3000 rows, again for each waiting page.

### Optimal

Let a service claim the larger of its running pages and its `keep`. A page may start when its service is below `most` and the claims, counted with this page, add up to no more than the workers. At a finish, find the services that may start a page, then take the first page of the line that belongs to one of them.

## Writing The Solution

Make one `Workers`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(waiting pages) per call at most and the extra space is O(running and waiting pages).

Common mistake: Trying only the first page of the line. If its service is at its `most`, everyone behind it waits although workers are idle, and the slow service has stopped the site after all.

**Give each dependency a wall and a promise, and let no queue stand in front of another.**
