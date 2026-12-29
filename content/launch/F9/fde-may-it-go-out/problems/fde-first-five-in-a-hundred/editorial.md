## Problem

**Open a new version step by step, and close it as soon as a step shows too many mistakes.**

```text
Input
1
{"steps": [5, 20, 100], "need": 60, "limit": 10, "first_day": 0, "days": [{"came": 400, "bad": 50}, {"came": 1200, "bad": 50}, {"came": 400, "bad": 100}, {"came": 300, "bad": 50}, {"came": 500, "bad": 50}]}

Output
{"next": 100, "shares": [5, 5, 20, 100, 100]}
```

Step 5 needs two days to reach 60 complaints. At step 20 exactly 10 percent were moved, which is not more than the limit, so the last step begins.

## Understand The Problem

- The counts belong to a step. Good days at 5 percent say little about 50 percent.
- Too few complaints is not good news. It is no news.
- The weekend holds back only the way up, never the way down.

> **Note:** Tell the desk each morning what share holds today. People who correct mistakes should know that they are also deciding.

## Coming Up With The Solution

### Example 1: a quiet city

Steps 5 and 100, need 30, 200 complaints a day. The new version sees 10 a day. After two days there are 20, too few; after three there are 30, all fine, and the fourth day runs with 100.

**Why this example?** One day alone would never have reached 30.

### Brute force

Write every day into a diary with its step, and each evening add up all days of the present step from the beginning. For 120 days that is about 7000 additions; it is right and easy to check.

### Optimal

Keep the place in `steps` and two sums. After a day add to them. Below `need` go on. Over `limit` run all other days with 0. Otherwise, if there is a next step and tomorrow is no weekend day, take it and set both sums to 0.

## Writing The Solution

Read the input, call `open_slowly`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) per case and the extra space is O(1).

Common mistake: Setting the sums to 0 while the weekend holds the step. The days that were waited through belong to this step and may still show that it was a bad one.

**Go up slowly and on good days only; go down at once and on any day.**
