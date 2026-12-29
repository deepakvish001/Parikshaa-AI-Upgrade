## Problem

**Let the console take a fee from any driver without knowing where the money lies.**

```text
Input                Output
7                    paid
driver ravi 100 60   paid
fee ravi 80          refused
fee ravi 50          30
fee ravi 40          130
left ravi            1
collected
refused
```

Ravi pays 80 from the card and 50 from the cash. Then the card has 20 and the cash 10, so 40 is refused: collected 130, refused 1.

## Understand The Problem

- `pay` answers one question: was the whole fee paid?
- "Card first, then cash, never both" is a rule about the driver's money, so it lives in the driver.
- `left()` is for people who want to know. The console does not decide with it.

> **Note:** This is the Law of Demeter: talk to the object you were given, not to the parts inside its parts.

## Coming Up With The Solution

### Example 1: a stationery shop

Card 40, cash 25. A fee of 30 leaves 10 on the card. A fee of 25 empties the cash. A fee of 5 comes from the card again. Collected 60, refused 0, left 5.

**Why this example?** The last fee shows that the card is tried first every time.

### Brute force

Give the console a branch for card, one for cash and one for fleets. It works, but the console now knows three ways to keep money, and each new way opens it again.

### Optimal

Move the money rule into `CardDriver.pay`. `collect` makes one call, adds the amount or counts a refusal, and returns the same answer. `FleetDriver` then works without any change.

```text
   Console ----------------> «interface» Driver
   collect, collected,        pay(amount), left()
   refused                       ^          ^
                                 |          |
                            CardDriver   FleetDriver
                            card, cash   (the program's)
```

## Writing The Solution

Make one `Console`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(1).

Common mistake: Checking `left() >= amount` in the console before calling `pay`. A driver with 30 and 30 has 60 left, and still cannot pay 50.

**Tell the driver to pay; do not open the wallet.**
