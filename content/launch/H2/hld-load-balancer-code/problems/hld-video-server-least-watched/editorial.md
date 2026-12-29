## Problem

**For each student, find the server with the fewest lessons running at this minute.**

```text
Input     Output
7         v1
2 v1 v2   v2
0 60      v1
0 5       v2
3 10      v2
5 10      v1
6 10
13 10
```

The lesson of 60 minutes keeps a student on `v1`. The lesson of 5 minutes on `v2` is over at 5, so `v2` gets the students of minutes 5 and 6. At 13 a lesson on `v1` ends, and `v1` has fewer again.

## Understand The Problem

- The count speaks of now, not of the day: a student who has left is no load.
- A lesson covers the minutes from its start up to, but not including, its end.
- `full` means that every server has reached `limit`; it is better to say no than to make the video stop for all.

> **Note:** The class has no clock. Lessons end only on paper until the next `start` comes and brings the time.

## Coming Up With The Solution

### Example 1: a quiet hour

2 servers, `limit` 5. At 0 come 3 lessons: 10 minutes on `v1`, 90 on `v2`, 20 on `v1`. The next student comes at 30. Two lessons are over, both on `v1`, so the counts are 0 and 1 and `v1` is chosen.

**Why this example?** If only one ended lesson were removed, both counts would be 1. The answer could still be right by luck, but the counts would be wrong from then on.

### Brute force

Keep all lessons of the day and count for each student who is watching. With 2000 students that is up to 2000 checks for one answer, nearly all of them about people who have gone.

### Optimal

Keep a count for each server and a heap of pairs, end and server. At each call pop while the earliest end is `now` or earlier, and lower the counts. Then take the first server with the smallest count. Each lesson goes in once and comes out once.

## Writing The Solution

Make one `LeastBusy`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + log q) per call, taken over all calls and the extra space is O(q).

Common mistake: Taking the number of requests sent as the load. A server that holds slow requests then gets as many new ones as an empty server, and slows down more.

**Least connections is only as good as its counts, so clean them before you choose.**
