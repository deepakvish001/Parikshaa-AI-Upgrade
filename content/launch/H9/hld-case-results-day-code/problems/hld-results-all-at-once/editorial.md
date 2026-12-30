## Problem

**Answer from the site's own copy only when that answer is surely what the office would give at this second.**

```text
Input               Output
11                  wait
1 10                origin
write 101 pass 10   pass
write 102 fail 10   unknown
bring 1 1           origin
ask 9 1 103
promise 1 2 15
ask 10 1 101
bring 1 2
ask 10 1 101
ask 14 1 103
ask 15 1 101
```

At 9 nobody hears anything but `wait`. At 10 the site misses message 2, so it cannot be sure. Once that message is there, it answers until the promise ends at 15.

## Understand The Problem

- `start` separates the arrival of a message from its effect, so results can lie at the site early.
- The numbers show that something is missing. They cannot show what.
- A promise has an end, so a site that is cut off stops answering by itself.

> **Note:** The missing message may be about any roll number. That is why one gap stops all answers of the site.

## Coming Up With The Solution

### Example 1: a gap in the middle

The site holds messages 1, 2 and 4. It has the promises `last` 2, `until` 30 and `last` 4, `until` 50. Nothing is missing up to 2, so it is sure up to 29. When 3 arrives, nothing is missing up to 4, and it is sure up to 49.

**Why this example?** The newer promise was no use for a while, and the older one still was. Both must be kept.

### Brute force

Keep all arrivals and check every promise against every number at each question. With 2000 lines that can be hundreds of thousands of steps for one answer.

### Optimal

Keep the number up to which nothing is missing. When a message arrives, move it forward as far as it goes. Each promise whose `last` is reached moves the furthest sure second; the others wait. A question then compares two times and looks through the few messages of one roll number.

## Writing The Solution

Make one `Site`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(messages of the roll) per question and the extra space is O(messages + promises).

Common mistake: Making the change happen when the message arrives. Each site then changes at its own moment, and two friends in two towns see two results. A site that lost the message would show the old one for ever and never know it.

**Send the change early, say when it counts, and let a copy that is not sure say so.**
