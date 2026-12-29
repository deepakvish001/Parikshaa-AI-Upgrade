## Problem

**Keep the panel's calls and move its three jobs into three parts that can be exchanged.**

```text
Input                  Output
10                     1
panel east arrival 2   2
take east plain        3
take east senior       1
take east plain        2
call east 4            3
call east 1            3:3 1:2
call east 3            1
board east             0
served east 1
served east 2
```

The arrival line gives 1, 2, 3. The board has size 2, so the call of counter 4 has fallen off. The tally knows one call of counter 1 and none of counter 2.

## Understand The Problem

- The line decides who is next, and nobody else knows that rule.
- The board decides what is seen, the tally only counts.
- The panel keeps the number of the last token and nothing more.

> **Note:** The user of the panel sees no change: same names, same answers.

## Coming Up With The Solution

### Example 1: a clinic with two rooms

Tokens 1 and 2 are taken. Room 1 calls 1, room 1 calls 2, room 2 calls and gets 0. The board shows `1:2` only, and the tally says 2 for room 1.

**Why this example?** It shows both rules that live in one place each: a room once on the board, and silence when nobody waits.

### Brute force

Add flags to the old panel, one for seniors and one for the loud board. Each method grows an `if` for each flag, and a third kind of line means reading all of it again.

### Optimal

Write each part so that it can be read alone: a queue, a short list, a map. The panel gets them in its constructor. `take` numbers and joins; `call` asks the line, and tells the others only when a token came. Any part may now be exchanged, and each can be tested without a panel.

```text
                CounterPanel
         take, call, board, served
          /          |          \
     «Line»       «Board»       «Tally»
   join, next   show, text    add, count
     ^    ^       ^     ^          ^
     |    |       |     |          |
 Arrival  |  LastCalls  |    CounterTally
  Line    |   Board     |
      SeniorLine    LoudBoard     (the program's)
```

## Writing The Solution

Make one `CounterPanel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a call, s the size of the board and the extra space is O(w + c), people waiting and counters.

Common mistake: Making the parts but letting the panel keep its own queue beside them. Everything works with the arrival line, and the first `SeniorLine` is silently ignored.

**A good front class says who does what, and does none of it itself.**
