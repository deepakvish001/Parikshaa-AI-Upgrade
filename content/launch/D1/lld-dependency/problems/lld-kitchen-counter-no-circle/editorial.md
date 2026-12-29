## Problem

**Let kitchen and counter work together while only one of them knows the other.**

```text
Input        Output
9            1
order t1 3   2
order t1 2   3
order t2 4   1 3
cooking      3 2
pass 3       1
cooking      1 3 2
waiting t1
pass 2
served
```

Dishes 1 and 3 cook together. Dish 1 is ready after 3 minutes and the counter gives dish 2. One minute later dish 3 is ready, and after 5 minutes dish 2.

## Understand The Problem

- The counter needs the kitchen's `cook`. The kitchen needs only somebody who hears `ready`.
- The interface belongs to the kitchen's side: it says what the kitchen wants to tell, not what a counter is.
- Calls still go both ways, but the knowledge goes one way.

> **Note:** `ready` may lead back into `cook` before `passTime` has ended. So the kitchen's lists must be in order before it tells anybody.

## Coming Up With The Solution

### Example 1: a tea stall with one stove

Table `x` orders tea for 1 minute and toast for 2. The tea goes to the kitchen, the toast waits at the counter. Let 3 minutes pass. After the first the counter hears that the tea is ready and gives the toast, which cooks in minutes two and three. Both are served.

**Why this example?** All of it happens inside one `passTime`, so the news must come in the right minute.

### Brute force

Give the kitchen a field of type `Counter`. It runs, but no kitchen can be made without a counter, and a display board would need a second kitchen class.

### Optimal

The kitchen goes minute by minute: cook, take the finished dishes off, tell, start the waiting ones. The counter keeps a line for each table, and only its first dish is in the kitchen. On `ready` it removes that dish and gives the next. The program makes both and connects them.

```text
   Counter -----------------------------> Kitchen
   lines of the tables, served            stoves, cooking, queue
   order, served, waiting                 setListener, cook,
      |                                   passTime, cooking
      |                                      |
      |  implements        «interface»       |  tells
      +----------------->  ReadyListener <---+
                           ready(number)
                                ^
                                |
                           Board (the program's)
```

## Writing The Solution

Make one `Kitchen`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a minute and the extra space is O(d).

Common mistake: Telling the listener while you walk over the stoves. Its `cook` then changes the list you are walking over.

**Break a circle where one side needs only to tell something.**
