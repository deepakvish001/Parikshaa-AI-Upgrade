## Problem

**How do you let a stream read and write your own time type?**

```text
Input         Output
2             10:15 to 12:45 150
10:15 12:45   23:30 to 11:20 710
23:30 11:20
```

10:15 to 12:45 is 150 minutes. 23:30 to 11:20 crosses midnight and takes 710 minutes.

## Understand The Problem

- A time is always five characters, with zeros in front where needed.
- The line is built in a string stream, so the operator must write to the stream it gets.

> **Note:** the stream stands on the left of the sign, so both operators are free functions.

## Coming Up With The Solution

### Example 1: a time with two small numbers

Read `06:04`. `in >> t.hour` takes 06 and gives 6, the next read takes the `:` into a `char`, and the last gives 4. To write it, 6 / 10 and 6 % 10 give `06`, then `:`, then `04`.

**Why this example?** both numbers are below 10, so any missing zero shows.

### Brute force

Read each time as text and cut it into digits by hand. It works, but every place that reads a time must repeat that code.

### Optimal

`in >> a` is read as `operator>>(in, a)`, and `out << a` as `operator<<(out, a)`. The reader takes `BusTime&` because it fills it; the writer takes `const BusTime&`. Both return the stream by reference. A stream cannot be copied, and the next link of the chain needs that very stream.

## Writing The Solution

Make one `BusTime`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing to `cout` inside the operator; the string stream then stays empty.

**Take the stream, use it, give the same one back.**
