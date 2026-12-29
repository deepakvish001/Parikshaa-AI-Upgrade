## Problem

**Price each job as the service does, then fill the minutes in order.**

```text
Input
1
{"per_minute": 7, "jobs": [{"kind": "text", "text": "Your booth has moved to the school."}, {"kind": "voice", "seconds": 30}, {"kind": "status"}, {"kind": "text", "text": "Bring your voter card."}]}

Output
[[1, 1], [5, 1], [1, 1], [1, 2]]
```

A short text, a call of 30 seconds and a status question make 7 units. The next text opens minute 2.

## Understand The Problem

- One character that is not plain changes the size of **all** parts of its text.
- 160 is the size of a text that stands alone; as soon as it is cut, each part holds only 153.
- A job that costs more than the whole minute is told to the customer and does not wait for ever.

> **Note:** Curly quotes and long dashes pasted from a word processor are not plain either. They are the usual cause of a doubled bill.

## Coming Up With The Solution

### Example 1: a notice of 310 plain characters

310 is more than 160, so it is cut by 153: 153, 153 and 4. That is 3 units. The same notice with one `₹` is cut by 67 and costs 5.

**Why this example?** Dividing by 160 gives 2, which is the number the office had in its plan.

### Brute force

Cut each text and each call into real pieces and count them. This cannot be wrong, but it copies every text again.

### Optimal

The number of parts is the length divided by the part's size, rounded up. Then walk over the jobs with the current minute and its used units. First set aside a job that costs more than a minute, then open a new minute if the units do not fit.

## Writing The Solution

Read the input, call `plan_minutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) per case and the extra space is O(1) besides the answer.

Common mistake: Opening the next minute before asking whether the job can go at all. The minute's free units are lost, though nothing was sent.

**Read the price list before you count the calls.**
