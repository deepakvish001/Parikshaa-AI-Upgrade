## Problem

**Turn a word into the right kind of ticket in one place, and refuse the words that mean nothing.**

```text
Input               Output
7                   sold
buy asha ordinary   sold
buy ravi express    30
ride asha 10        50
ride ravi 10
ride asha 5
fare asha
fare ravi
```

Asha's ordinary ticket holds 15 km, which is 30 rupees. Ravi's express ticket holds one ride of 10 km: 30 for the way and 20 for the ride.

## Understand The Problem

- `Ticket` is all that the program sees. It never writes the name of a ticket class.
- Each ticket keeps its own rides, so each buyer needs an own object.
- An unknown word is an answer too: the exception.

> **Note:** A class whose job is to choose and make objects is called a factory.

## Coming Up With The Solution

### Example 1: two friends at a bus stand

Both buy `express`. The first rides 4 km and pays 12 and 20, so 32. The second has not moved and pays 0. Then the first asks for `metro`. This is refused, and the fare is still 32.

**Why this example?** It shows both promises, a new object for each call and no guess for an unknown name.

### Brute force

Write the `if` for the kinds wherever a ticket is needed. It works at one counter. With a second counter the same lines stand twice, and one day only one of them learns a new kind.

### Optimal

Each ticket class holds its own fare rule. `create` is the only place where names and classes meet: it compares the word, calls the constructor and returns the object as a `Ticket`. The last branch throws. A new kind is one class and one line here, and the program stays as it is.

```text
   program ----------> TicketFactory
      |                 create(kind)
      |                     | makes
      v                     v
   «interface» Ticket: ride(km), fare()
        ^            ^            ^
        |            |            |
  OrdinaryTicket ExpressTicket DayTicket
```

## Writing The Solution

Make one `TicketFactory`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) a ticket.

Common mistake: Making the three tickets once and handing the same ones out again. It saves nothing, and all the ordinary travellers write their rides on one ticket.

**Let one place know the names, and let it say no clearly.**
