## Problem

**Choose batch size, wait and writers so that logs are saved in time, a crash loses little, and the writes are few enough to pay for.**

```text
Input
2
{"hours": [[400, 10], [20, 14]], "fixed_ms": 10, "log_us": 1000, "limit_ms": 120, "max_lost": 30, "writer_price": 50, "write_price": 100, "budget": 132}
{"hours": [[400, 10], [20, 14]], "fixed_ms": 10, "log_us": 1000, "limit_ms": 60, "max_lost": 30, "writer_price": 50, "write_price": 100, "budget": 247}

Output
{"batch": 30, "wait_ms": 100, "writers": 1}
delay:ok lost:ok busy:ok cost:ok
{"batch": 15, "wait_ms": 35, "writers": 1}
delay:ok lost:ok busy:ok cost:ok
```

In the rush 30 logs gather in 72.5 ms, and a crash may not lose more. At 20 logs a second the wait closes the batch after 100 ms, with 3 logs.

## Understand The Problem

- One pair of numbers serves the whole day. In a rush the size closes a batch, in a quiet hour the clock does.
- Each write has a fixed part, so small batches keep the writers busy with nothing.
- The first log of a batch waits the longest. Its delay counts for the need.

> **Note:** The judge does not compare your design with ours. It runs the same day through yours.

## Coming Up With The Solution

### Example 1: one size, two hours

Say a batch is full at 50 logs. At 500 logs a second it closes after 98 ms. At 5 logs a second it would need 9800 ms. With a wait of 400 ms it closes with 3 logs instead.

**Why this example?** The size was right for the rush and useless at night. The clock alone, at 400 ms, would let 201 logs gather in the rush.

### Brute force

500 sizes, 5001 waits and 100 writers make 250 million designs.

### Optimal

Fix the size. A longer wait can only make batches bigger, so there are fewer writes and less work, but more delay and more to lose. The best wait for this size is therefore the longest one that is still safe in every row, and halving finds it. The writers follow by one division from the busiest row. Then compare all 500 sizes, because a smaller size can allow a longer wait: in a middling hour the batch fills in time and no longer needs the clock.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(batch · rows · log(wait_ms)) and the extra space is O(rows).

Common mistake: Tuning for the rush and stopping there. The quiet hours have few logs, but each of them carries the same promise.

**The size protects the busy hour, the clock protects the quiet one, and every write you save is paid with delay.**
