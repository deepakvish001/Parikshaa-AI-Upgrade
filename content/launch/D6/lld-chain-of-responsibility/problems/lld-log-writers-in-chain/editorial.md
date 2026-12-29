## Problem

**Let a log line pass along a chain in which every handler may write it and some may stop it.**

```text
Input                          Output
7                              2
area card pay 3 mail go        1
area rest all 1 file go        pay-card: no reply
chain card rest                pay-card: no reply | pay: slow
log card 4 pay-card no reply
log card 2 pay slow
page mail
page file
```

`card` accepts the error, because `pay-card` belongs to `pay` and 4 is at least 3. `rest` accepts it too, so 2 is returned. The info line is written only by `rest`.

## Understand The Problem

- Not accepting a line is not the same as stopping it.
- A handler stops only a line that it has written itself.
- The level can change while the program runs, so it is read for each line.

> **Note:** Unlike a chain that looks for one person to decide, here many handlers may act on the same line.

## Coming Up With The Solution

### Example 1: notices in a hostel

The warden's board takes everything about water from level 2 on and stops it. The gate's board takes all lines. A water notice of level 3 stays with the warden. A water notice of level 1 is not for the warden, so it reaches the gate.

**Why this example?** The same area gives two different ways, because the stop depends on the acceptance.

### Brute force

Give each handler class a whole `log` method of its own. Each copy must write, stop, pass on and count. The program's `EveryNth` would have to repeat all of it, and one missing call silently cuts the chain behind it.

### Optimal

Put the walk into `LogHandler.log`: ask `accepts` once and keep the answer, write, then stop or go on, and add up the numbers. Subclasses fill in only `accepts`, `write` and perhaps `stops`. Returning `next` from `setNext` lets a chain be written in one expression, in the order in which lines pass it.

```text
            LogHandler ----------+
      setNext, log               | next, 0..1
      accepts, write, stops <----+
           ^          ^
           |          |
      AreaLogger   EveryNth (the program's)
       setLevel       |
           |          |
           +--> Page <+
              add, lines
```

## Writing The Solution

Make one `LogHandler, AreaLogger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) for a line that passes h handlers and the extra space is O(h).

Common mistake: Asking `accepts` again when it is time to stop. It looks harmless for a logger that only compares, but a handler that counts is moved forward twice for one line.

**Write the walk once in the base class, and let subclasses only say what is their own.**
