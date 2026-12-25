## Problem

**Find the earliest minute by which all staff can know, with at most k pager messages.**

```text
Input       Output
6 1         2
1 1 1 2 2
```

With one pager, member 2 is paged. The officer then has two juniors left and member 2 has two, so both finish at minute 2. By minute 1 each could phone only one.

## Understand The Problem

- `p[i]` is the senior who may phone member `i`.
- One member makes one call per minute.
- A paged member knows at minute 0 and can phone from then on.

> **Note:** If T works, every larger minute works too.

## Coming Up With The Solution

### Example 1: one senior with three juniors

Take a senior whose three juniors must know by minutes 1, 3 and 3. All three can be phoned: minutes 1, 2 and 3. The senior must start at once, so the senior's own latest minute is 0. With deadlines 0, 3 and 3 the first gets a pager, the other two are kept and the senior may know as late as minute 1.

**Why this example?** It shows how the deadlines of juniors turn into the deadline of the senior.

### Brute force

Try every set of paged members and simulate. With 100000 members the number of sets is beyond any computer.

### Optimal

Fix T and count the fewest pagers. Visit members from n down to 1. A member without juniors must know by minute T. Otherwise sort the juniors' latest minutes. A junior phoned j-th needs a latest minute of at least j, so take them in order and keep one when it is larger than the number kept. The rest are paged. Using one more pager here can never help, because it could only move this member's deadline, and paging the member itself does that completely. So keep the largest count, and among those choose the juniors with the largest minutes, which gives the latest deadline. Binary search T from 0 to n - 1.

## Writing The Solution

Read the input, call `alertTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-alert-calls-with-pagers-run]]

The time complexity is O(n log^2 n) and the extra space is O(n).

Common mistake: letting only the first phoned junior limit the senior. The j-th junior waits j minutes, so every kept junior limits the senior.

**First use the fewest of the limited resource, then give the parent as much room as possible.**
