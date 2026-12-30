## Problem

**Get one good answer for each question from two servers, using the second only when the first is slow or fails, and tidy up behind you.**

```text
Input                Output
4                    0 a send 1
50                   30 a done 120
a 0 30 120 40 121    100 b send 1
b 100 90 85 21 84    150 b send 2
c 200 10 bad 25 60   171 b cancel 1
                     171 b done 84
                     200 c send 1
                     210 c send 2
                     235 c done 60
```

For `b` copy 2 starts 50 ms later and still comes first, at 171. Copy 1 is out at that moment, so it is cancelled. For `c` the failure at 210 is itself the signal to send copy 2.

## Understand The Problem

- A failure is news too: after it there is nothing to wait for on the first server.
- A copy that failed or was never sent must not be cancelled.
- The ring comes always. Whether it still means something, only your state can tell.

> **Note:** The rule for the same moment decides only the order of the calls. With the right state, no line of your code needs to ask about equal times.

## Coming Up With The Solution

### Example 1: both copies fail

Take `delay` 20. Copy 1 goes out at 0 and copy 2 at 20. Copy 2 fails at 25: copy 1 is out, so wait. Copy 1 fails at 40: copy 2 was sent and nothing is out, so finish with `None`. Had copy 1 brought a height at 40, that would have won, with nothing to cancel.

**Why this example?** The same event, a failure, has three different results: send the other copy, wait, or give up. What is out and what was sent decides which.

### Brute force

From the numbers of a line the whole story can be worked out: when copy 2 goes, when both answer, who is first. But a real program does not know the answer times in advance.

### Optimal

For each open question keep the copies that are out and whether copy 2 was sent. An answer first takes its copy out of the set. A failure sends copy 2 if it was not sent, and then waits if the set is not empty. In all other cases cancel what is in the set, forget the question and finish.

## Writing The Solution

Make one `Hedger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(open questions).

Common mistake: Letting any first answer win. An ill server often fails very fast, so its quick error would beat the healthy server each time, and the second copy would make things worse.

**Send the second copy late, take the first good answer, and cancel only what is really still out.**
