## Problem

**Work out a parking fee at any time, using only the clock that was passed in.**

```text
Input          Output
8              40
enter gate     no
tick gate 70   40
fee 1          yes
leave 1        0
pay 1
tick gate 10
leave 1
fee 1
```

After 70 minutes two hours have started, so 40 is due and the car cannot leave. It pays 40. Exactly 10 minutes later the exit is still free, and after that the fee is 0.

## Understand The Problem

- The ticket depends on `Clock`, one small method. It never says where the time comes from.
- What changes with time is not stored. Only events are stored: coming in, paying, going out.
- `pay` and `fee` must agree, so both use the same private method.

> **Note:** A test can move a day on in one line. With the real clock nobody would ever test the second day.

## Coming Up With The Solution

### Example 1: a market car park with a clock at the gate

A car comes in at 100. At 130 the driver pays 20. At 145 the 10 minutes are over, but the stay of 45 minutes still costs 20, so nothing is due. At 165 the stay is 65 minutes, the price is 40, and 20 more is due.

**Why this example?** It shows that the price counts from coming in, and the payment is taken off it.

### Brute force

Read the computer's time inside `fee`. The class is as long as before, but its result depends on when the test runs, and a test of three days takes three days.

### Optimal

Store the clock in the constructor and read it once in each call. `due(now)` answers 0 for a car that is out or has just paid, otherwise the price less what is paid. The price rule is a method of its own, without a clock.

```text
   ParkingTicket ----------------> «interface»
   entered, paid,                    Clock
   paidAt, out                       now()
   fee, pay, leave                     ^
     - due(now)                        |
     - price(minutes)            HandClock (the program's)
                                 gate, tower
```

## Writing The Solution

Make one `ParkingTicket`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) for a ticket.

Common mistake: Reading the clock only in the constructor, or keeping one clock for the whole class. Then a second ticket disturbs the first.

**Time is something a class needs, so hand it in like everything else.**
