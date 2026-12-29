## Problem

**Count each user's served calls of the day and stop them at the limit, behind the interface of the service.**

```text
Input               Output
8                   mira/sum
limiter free 2      mira/map
ask free mira sum   limit
ask free mira map   om/sum
ask free mira sum   2
ask free om sum     1
used free mira      mira om
refused free mira
top free 5
```

mira's two calls are counted, so the third gets `limit` and never reaches the service. om is counted apart.

## Understand The Problem

- The service is the same with or without the limit; the callers too.
- The proxy decides twice: before the call whether it may go, after it whether it counts.
- Counted calls belong to a day, refused calls to the whole life of the object.

> **Note:** A proxy that looks after the use of a costly object is often called a smart reference, here with a rate limit.

## Coming Up With The Solution

### Example 1: a hostel's laundry desk

The limit is 1. Dev asks while the desk is busy: nothing is counted. He asks again and is served, a third time he gets `limit`. The next day he has 0 used and 1 refused.

**Why this example?** It goes through every state: busy, served, refused, and a new day.

### Brute force

Keep a list of all calls and count through it on each question. The answers are right, but after a year each call walks through a year of calls.

### Optimal

Keep the counts of one day in a table with the number of that day. One small private method compares the day with the clock and empties the table if needed, and every method that reads the counts goes through it. The refused calls have a table of their own that is never emptied. All of it lives in the object, so a second limiter starts clean.

```text
   caller ----> «interface» Answers <-------------+
                 ask(user, question)              | real
                   ^               ^              |
                   |               |              |
           DoubtService       LimitedAnswers -----+
           (the program's)    used, refused, topUsers
                                   |
                                   v
                           «interface» Clock
                               today()
```

## Writing The Solution

Make one `LimitedAnswers`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call, O(u log u) for the top users and the extra space is O(u) for u users.

Common mistake: Looking at the clock only inside `ask`. Then `used` and `topUsers` show yesterday's numbers until somebody asks a question.

**Let one private method answer "whose day is it", and read the counts only through it.**
