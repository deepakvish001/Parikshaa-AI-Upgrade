## Problem

**Pay an exact amount from limited notes, and let a failure change nothing but the block.**

```text
Input              Output
12                 4
new 10 2000 3000   10
load 500 4         paid 500x3 100x2 open
load 100 12        over-slip
take asha 1700     over-day
take asha 2500     1300
take asha 1400     no-notes
left asha          1
take ravi 750      1300
notes 500          3000
total
day
left asha
```

In the second sample 700 is planned as one 500 and one 200. The second push jams, so the tray is pulled back. The card still has 4400, the machine still 1700.

## Understand The Problem

- The limits need only numbers, the plan needs only the cassettes, and only the last step touches the feeder.
- The largest note is not always right: a count may have to go down so that the rest works out.
- A cassette knows its notes and whether it is blocked, and `load` settles both.

> **Note:** The feeder is handed in, so a test can jam it at will and read its calls.

## Coming Up With The Solution

### Example 1: a machine at a village fair

It holds two 500 and four 200; asked are 1100. Two 500 leave 100, which nothing makes. One 500 leaves 600, which is three 200. The plan is 500 once and 200 three times. If the 200s jam, the 500 goes back too.

**Why this example?** Until the tray opens, all of this is only an idea, so the books were never wrong.

### Brute force

Push the largest notes at once and see what is left. At 100 left the machine is stuck with two notes in the tray.

### Optimal

Split `withdraw` into limits, plan, feeder and books. The plan is a private method that changes nothing. The feeder method answers true or false. Notes and the card's day change only after true.

```text
  CashMachine ------------------------> «interface» Feeder
  load, withdraw, newDay                 push(value, count)
  notesLeft, total, leftToday            present(), pullBack()
     |              |                          ^
     | value ->     | card -> paid today       |
     v              v                    the program's feeder:
  Cassette        { asha: 1200 }         writes down each call,
  notes, blocked                         jams when it is told to
  load(count)

  withdraw:  limits -> plan -> feeder -> books
```

## Writing The Solution

Make one `CashMachine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(v · a · n) for a withdrawal, a the amount in tens, n the notes of a value and the extra space is O(v · a).

Common mistake: Lowering the notes first and adding them back after a jam. Sooner or later one place is forgotten, often the card's limit.

**Do what can fail before you write down that it happened.**
