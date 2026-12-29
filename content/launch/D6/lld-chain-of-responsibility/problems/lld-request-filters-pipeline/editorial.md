## Problem

**Run a request through filters that may answer, change it or pass it on.**

```text
Input                Output
11                   401
pipe app 0           200 asha fees-due 1
guard g fees         200 asha fees-due 1
memory m             fees-due
use app g
use app m
ask guest fees-due
send app
ask asha fees-due
send app
send app
path
```

The guard answers `401` for the guest, so nothing behind it runs. Asha passes, the desk answers with its call number 1, and the memory keeps that. Her second request ends at the memory.

## Understand The Problem

- A filter sees only the request and `next`, never the list it stands in.
- What a filter does before `next` happens on the way in, and what it does after it happens on the way back.
- The same object may serve many pipelines, so it must not remember who comes next.

> **Note:** Web servers often call these filters middleware.

## Coming Up With The Solution

### Example 1: a library counter

Three steps stand in a row: retry, rename, counter. The counter is busy at its second call. The request passes the rename, gets `503`, and retry calls its `next` again. The new call must pass the rename once more, and the counter then sees the new path.

**Why this example?** Only a second call of `next` shows whether the place was kept in the right spot.

### Brute force

Keep a number in the pipeline and raise it at each call of `next`. One request with well-behaved filters passes. When a filter calls `next` twice, the number is already at the end, and the filters behind are skipped.

### Optimal

Make a tiny `Handler` for each place in the list. It calls the filter at its place and hands it the handler of the following place, and the last one is the `end`. Such a handler never changes, so it can be called again. The filters stay just as small: `Guard` answers, `Rename` hands on a new `Request`, and `Memory` looks before and stores after.

```text
       «interface»                    «interface»
         Handler <------- next -------- Filter
      handle(request)            apply(request, next)
        ^    ^    ^                 ^   ^   ^   ^
        |    |    |                 |   |   |   |
     Desk  Step  Pipeline       Guard Rename Memory Retry
             ^    |  use, handle        ^
             |    |                     |
             +----+------ 0..* ---------+
        Desk and Retry are the program's
```

## Writing The Solution

Make one `Pipeline, Guard, Rename, Memory`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) for a request that passes f filters and the extra space is O(f).

Common mistake: Writing the new path into the request that came in. The answer is right, but the caller still holds that object and finds it changed.

**Let `next` know its own place, and leave the objects you were given as they were.**
