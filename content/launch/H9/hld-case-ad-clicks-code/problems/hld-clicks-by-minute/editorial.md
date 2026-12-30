## Problem

**Count each click in the minute it was made, and keep the billing office up to date without sending it noise.**

```text
Input                       Output
13                          counted
30 500                      counted
click 10 c1 p1 ladoo 5      skipped
click 50 c2 p2 ladoo 48     sent nothing
click 61 c1 p1 ladoo 5      counted
close 89                    sent 0/bangles=1 0/ladoo=2
click 90 c3 p1 bangles 59   2
close 90                    counted
live ladoo 0                3
click 100 c4 p2 ladoo 55    2
live ladoo 0                sent 0/ladoo=3
bill ladoo 0 1              3
close 120
bill ladoo 0 1
```

Minute 0 is sent at 90 with 2 clicks for `ladoo`. `c4` arrives at 100, and the screen shows 3 at once. The office hears of it at 120, in a new line with the whole count.

## Understand The Problem

- The time of the click decides its minute, never the time of arrival. A slow network must not move a click into another minute.
- The screen reads what is true now. The bill reads what was sent, so the office can always explain its number.
- A late click and a fraud are the same kind of event for the bill: a count has moved.

> **Note:** A whole count can be sent twice without harm. A difference that is sent twice makes the bill wrong.

## Coming Up With The Solution

### Example 1: two spans over one click

Phone `p` clicks at 10. A span from 0 to 20 takes the click off: 1 becomes 0. Then a span from 5 to 30 comes. If the click were still in the phone's list, the count would fall to -1.

**Why this example?** Each counted click leaves the list when it is taken off, so it can be taken off only once. The span stays for ever, so a click that is still on its way meets it too.

### Brute force

Keep lists of clicks, spans and sent lines, and count again for each question. With 2000 calls that already means millions of steps.

### Optimal

Hold two maps by minute and ad: the count of now and the count last sent. One small method changes a count and marks its place. `close` looks at marked places that are ready, compares the two numbers, sends where they differ, and clears the mark. Places that are not ready keep theirs.

## Writing The Solution

Make one `Clicks`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per click, O(changed) per close and the extra space is O(clicks).

Common mistake: Treating a closed minute as finished. In a real system phones wake up late and fraud is found days later, so a bill without corrections is wrong a little every day.

**Keep what is true apart from what you have told others, and send whenever the two differ.**
