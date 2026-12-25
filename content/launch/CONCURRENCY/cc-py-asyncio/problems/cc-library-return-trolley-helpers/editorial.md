## Problem

**How do you share books among `w` helpers, know when each round is done, and close the day cleanly?**

```text
Input      Output
2 2        shelved 2 shelves 12 torn 1
3 5 -2 7   shelved 3 shelves 16 torn 1
1 4        puts 6 marks 6 stops 2
           busy 2 left 0
```

The first round has two good books and one torn book, so the report shows 2 shelved and 1 torn. Six items pass through the queue in all.

## Understand The Problem

- `join` watches marks, not the queue's size.
- A torn book is finished too.
- Each helper must eat exactly one stop value.

> **Note:** which helper gets which book is not fixed, so nothing printed depends on it.

## Coming Up With The Solution

### Example 1: two helpers and a torn book

Put 3, -5 and 6. Helper one takes 3 and helper two takes -5; both are at work. The queue still holds 6. `shelve(-5)` raises, but `finally` marks it done. The other books follow. After the third mark `join` wakes and the report shows 2 shelved, 1 torn. Two `None` values then send both helpers home.

**Why this example?** it shows that the queue can be empty long before the work is over.

### Brute force

One loop that shelves book after book gives the same counts, but only one book is handled at a time, and there is no queue. It costs the same total work.

### Optimal

Start `w` tasks. Each loops: take an item, work inside `try`, call `task_done` in `finally`, and return on `None`. The caller puts a round, awaits `q.join()` and reports. A counter inside the queue goes up on every put and down on every `task_done`; `join` waits for zero. At the end put `w` stop values and gather the tasks.

## Writing The Solution

Read the input, call `run_day`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total books + w) and the extra space is O(total books + w).

Common mistake: calling `task_done` right after `get`, which lets `join` return while books are still in hand; or sending one stop value for many helpers.

**Mark after the work, join before the report, and one stop value per worker.**
