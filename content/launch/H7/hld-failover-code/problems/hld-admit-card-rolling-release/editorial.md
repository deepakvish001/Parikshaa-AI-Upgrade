## Problem

**Move all servers to the new version in small batches, look after each batch whether the site is worse than before, and undo everything if it is.**

```text
Input
2
{"servers":3,"size":2,"extra":5,"least":100,"fails":[],"runs":[[[1,100,2],[1,100,1],[1,100,3]],[[1,100,7],[1,100,7],[1,100,2]],[[1,100,5],[1,100,8],[1,100,8]]]}
{"servers":3,"size":2,"extra":5,"least":100,"fails":[],"runs":[[[1,100,2],[1,100,1],[1,100,3]],[[1,100,7],[1,100,8],[1,100,2]],[[1,100,0],[1,100,0],[1,100,0]]]}

Output
?3 +s1 +s2 ?2 +s3 ?3 = released
?3 +s1 +s2 ?2 -s2 -s1 = rolled back
```

2% of requests failed before, and 5 more points are allowed. 14 errors of 200 are exactly 7%, so the release goes on; 15 of 200 close the gate.

## Understand The Problem

- The first measure is the yardstick. A site that always has some errors is judged by its own past.
- The last batch is only what is left; it gets a gate like all the others.
- `up`, enough requests and the error rate are three different proofs. Each one alone can stop the release.

> **Note:** `least` is there because 0 errors of 0 requests prove nothing.

## Coming Up With The Solution

### Example 1: a slow leak

Take 3 servers with `size` 1, 100 requests each, 0 errors before and `extra` 4. After `s1` the gate sees 2 of 100. After `s2` it sees 9 errors on `s1` and 0 on `s2`: 9 of 200 is 4.5%, more than 4%. Take back `s2`, then `s1`.

**Why this example?** The batch of `s2` was clean. Only the measure of all new servers showed that `s1` gets worse with time.

### Brute force

Look at the figures of all batches at once and find the first bad one. That is fine for checking old logs, but during a release the later figures do not exist yet.

### Optimal

Keep one list of servers on which the new version was tried, and add a server before its install. The gate measures that list; the roll back walks it from the end. For the rate, multiply both sides by `R`, `r` and 100: the gate is open when `E * r * 100` is at most `(e * 100 + extra * r) * R`.

## Writing The Solution

Read the input, call `release`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(servers) per batch and the extra space is O(servers).

Common mistake: Taking back only the last batch. The earlier servers run the same bad version; they were just lucky at their own gate.

**Go forward in small steps, compare with yesterday, and when you go back, go back all the way.**
