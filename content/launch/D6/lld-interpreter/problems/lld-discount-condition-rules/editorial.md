## Problem

**Turn a line of conditions into objects that answer for any order.**

```text
Input                              Output
7                                  yes
rule fest total > 500 and member   no
rule small total < 500             0
set total 620
mark member
check fest
check small
asked
```

620 is above 500 and the mark `member` is there, so `fest` answers yes. 620 is not below 500, so `small` answers no.

## Understand The Problem

- Reading and asking are two jobs. The reader works once, the conditions answer many times.
- `Above`, `Below` and `Marked` look at the order. `Both` only looks at two other conditions.
- `Both` is a condition itself, so three parts are a `Both` inside a `Both`.

> **Note:** A small language whose sentences become a tree of objects is the Interpreter pattern.

## Coming Up With The Solution

### Example 1: free delivery

`near and total > 200 and gift` becomes `Both(Both(near, total > 200), gift)`. For an order of 150 with the mark `near`, the inner pair asks `near`, yes, then 150 > 200, no. The outer pair stops there and never asks `gift`.

**Why this example?** It shows that one failed part ends the whole question.

### Brute force

Keep the text and split it again at every question. The splitting is repeated each time, and a condition without a text, like the program's `Every`, cannot take part.

### Optimal

Each kind of part gets its own class with `holds`. `Both` keeps two conditions of any class, so your parts and the program's `Every` fit together. The reader is the only place that knows how the text looks. A new sign needs one new class and one line in the reader.

```text
  ConditionReader ---- makes ---> «interface» Condition <-----+
  read(text)                       holds(order)               |
                                    ^  ^  ^  ^                | first,
            +-----------------------+  |  |  +---------+      | second
            |            +-------------+  |            |      |
          Above        Below           Marked         Both ---+
       name, limit   name, limit        mark

  Every (the program's) is a Condition too.
```

## Writing The Solution

Make one `ConditionReader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(parts) for a question and the extra space is O(parts).

Common mistake: Storing the answer in the condition. A condition is a question, and the order can change before it is asked again.

**Read a sentence once into objects, then ask the objects.**
