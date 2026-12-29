## Problem

**Order only while the yes is good and the rate is not above the one that Harish saw.**

```text
Input
1
{"tries": 2, "look": 5, "rates": [[0, 4180], [400, 4310]], "answers": [{"after": 60, "late": 600, "yes": true, "good_for": 300}, {"after": 30, "late": 0, "yes": true, "good_for": 300}]}

Output
{"asked": [4180, 4310], "end": "placed", "placed": [[705, 4310]]}
```

The first yes ended at 365 and the message came at 665. The second yes is quick, and the order goes out at 705.

## Understand The Problem

- `at` is when he pressed, not when you got the message.
- The question to the mill takes time too, so the clock is read after it.
- A lower rate is fine: he agreed to pay up to what he saw.

> **Note:** Between the check and the order there is still a small gap. Good order systems therefore take the highest allowed rate and the last allowed time along with the order.

## Coming Up With The Solution

### Example 1: a rain coat bought with a coupon that ends at 8 o'clock

Asked at 0, pressed at 10, good for 60, so until 70. The message comes at 50, the mill answers at 65 with a rate that is 5 lower. 65 is before 70: the order goes out at the lower rate.

**Why this example?** It has all four times in it, and only one of them is compared with 70.

### Brute force

Work out a table of all rounds from the case and read off the first good one. A real desk cannot do that, because it does not know tomorrow's answers.

### Optimal

Loop `tries` times. Ask with the rate in hand and stop at a no. Get the fresh rate, then compare both the rate and `desk.now()`. If one of them fails, the fresh rate is the one for the next question.

## Writing The Solution

Read the input, call `buy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) calls per case and the extra space is O(1).

Common mistake: Checking the time first and asking the mill afterwards. Everything slow must come before the check, nothing between the check and the write.

**An old yes is a question, not an answer.**
