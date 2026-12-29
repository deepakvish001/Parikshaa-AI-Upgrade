## Problem

**Play the day through and note when each file starts, with a limit on the computers of one customer.**

```text
Input
1
{"computers": 2, "per": 1, "files": [["Rosewood", 0, 10], ["Gill", 2, 10], ["Rosewood", 3, 4], ["Zoya", 4, 1]]}

Output
{"as_it_was": {"longest": {"Gill": 0, "Rosewood": 7, "Zoya": 8}, "starts": [0, 2, 10, 12]}, "with_the_rule": {"longest": {"Gill": 0, "Rosewood": 7, "Zoya": 8}, "starts": [0, 2, 10, 12]}}
```

Rosewood has one file running until 10 and Gill one until 12. The file of 3 came before Zoya's, so it gets the first free computer, and she gets the second at 12.

## Understand The Problem

- The limit counts what is running now, not what is waiting.
- A file that may not run does not block those behind it, and it does not lose its place.
- A computer may stand idle while the planner has files waiting. That is the price of the rule, and the owner should see it in `longest`.

> **Note:** Four more computers would have helped for a day. The planner would simply have sent its files to eight.

## Coming Up With The Solution

### Example 1: a studio with two computers and a limit of one

Files come at 0: two of the planner with 6 seconds each, and one of Gill with 2. At 0 the planner's first and Gill's file start. At 2 a computer is free, but the planner may not take it. At 6 the planner's second starts.

**Why this example?** From 2 to 6 a computer is idle on purpose, ready for the next small order.

### Brute force

Look at every moment at all files and all running work again. It gives the right times and is fine for a small day, but each step costs as much as the whole queue.

### Optimal

Only two things change the picture: a file ends or a file comes. Keep the ends in a heap and jump to the next of these moments. First free the computers, then add the new files, then hand out. With one queue for each customer you compare only their front files, and the smallest number among those below the limit goes next.

## Writing The Solution

Read the input, call `replay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * (c + log m)) per call, for c customers with waiting files and the extra space is O(n).

Common mistake: Stopping at the front of the queue when its customer is at the limit. Then the rule makes things worse: the computers are idle and everybody still waits.

**Limit the one, and let the others walk past.**
