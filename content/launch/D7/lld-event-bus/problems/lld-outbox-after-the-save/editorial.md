## Problem

**Tie an event to the save of its change, and make a repeated delivery harmless.**

```text
Input         Output
8             ok
begin         ok
set stock 9   ok
note sold     ok
save          9
get stock     try 1 sold
deliver       got sold
deliver       1
waiting       0
              -
```

One save gives the value 9 and event 1 at the same moment; the first `deliver` empties the outbox.

## Understand The Problem

- Values and events of a change share one fate: both count or neither does.
- `false` from the sender is not "no", it is "I do not know".
- The number is given at the save, so all copies of an event carry the same one.

> **Note:** The store promises "at least once", the inbox turns it into "handled once".

## Coming Up With The Solution

### Example 1: a kitchen that hears of paid orders

Events 1 and 2 wait, and the line loses every answer. The first `deliver` sends 1; the kitchen cooks. With the line up again 1 and 2 are sent. The kitchen knows 1 and cooks only 2.

**Why this example?** The same event arrives twice, and yet one meal is cooked for each order.

### Brute force

Sending inside `note` needs no outbox. But then a cancelled order is already in the kitchen, and when the line is down the event is gone while the order is saved.

### Optimal

The open change is an object that is moved or dropped as a whole, so half a change cannot happen. `deliver` looks at the first event and removes it only after `true`; stopping there keeps the order. `Inbox` guards the listener with a set of numbers, and the listener knows nothing of all this.

```text
       Store                              «interface»
  begin, set, note        send(id, text)    Sender
  save, cancel, get     ---------------->     |
  deliver, waiting                            | the program's Line
    |          |                              v
 open change   outbox                       Inbox
 values,       1 paid                    receive(id, text)
 events        2 sent                    numbers seen
                                              |  only new ones
                                              v
                                    «interface» Listener
```

## Writing The Solution

Make one `Store`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for each event and value, O(e) for a deliver and the extra space is O(values + events + numbers seen).

Common mistake: Removing the event before the answer is there. Everything works on a good line, and one bad evening loses an event for ever.

**Save the event with the data, send it until it is confirmed, and let the receiver count it once.**
