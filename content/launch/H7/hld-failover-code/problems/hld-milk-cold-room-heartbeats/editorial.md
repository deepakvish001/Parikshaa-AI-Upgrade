## Problem

**Say for each room whether it is up, suspected or down, when its heartbeats may come late, twice or in the wrong order.**

```text
Input               Output
12                  rampur up
5 10 2              rampur suspected
rampur              rampur down
beat 4 rampur 4     rampur up
beat 6 rampur 2
ask 8 rampur
ask 9 rampur
beat 15 rampur 13
ask 15 rampur
beat 16 rampur 15
beat 17 rampur 16
beat 18 rampur 17
ask 18 rampur
```

The newest `sent` is 4, so the room is suspected at 9 and falls at 14. The heartbeats sent at 15 and 16 bring it back at 17.

## Understand The Problem

- `suspected` is a soft word: look closer, but do not move the milk yet. `down` is the one people act on.
- Going down is an event of the clock. It happens even when no method is called in that second.
- Coming back is harder than staying up, so that a room with a loose wire does not call the van every minute.

> **Note:** The largest `sent` is never replaced by a smaller one.

## Coming Up With The Solution

### Example 1: a late heartbeat after the fall

Take `suspect` 2, `down` 5, `back` 1. The newest `sent` is 0, so the fall is at 5. At 7 a heartbeat sent at 4 arrives: 4 is not greater than 5, so nothing changes. At 8 one sent at 7 arrives: it counts, it is 1 second old, and the room is up.

**Why this example?** Had the class looked only when asked, the heartbeat at 7 would have hidden a fall that had already happened.

### Brute force

Keep all heartbeats and go through them again for each question. With 3000 lines that is up to 3000 steps for one answer.

### Optimal

Keep the largest `sent` for each room. Start both methods with the same small step: if the silence has reached `down`, write down the second of the fall, which is the largest `sent` plus `down`. While the room is down, gather the `sent` values after the fall in a set, which drops copies by itself. The newest `back` of them are all you need.

## Writing The Solution

Make one `Watch`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(back) per call at most and the extra space is O(rooms × back).

Common mistake: Using the time of arrival. It works in the office, where the network is quick. In the village, ten old heartbeats arrive together after a break and a dead room looks healthy.

**Judge the sender by the time it wrote, and settle what the clock has done before you read the letter.**
