## Problem

**Move a customer through card, pin and amount, and refuse all that does not belong to the step.**

```text
Input                Output
10                   refused
card asha 4321 900   ok
machine m1 500       wrong
pin m1 4321          ok
insert m1 asha       notes
pin m1 1111          paid
pin m1 4321          empty
amount m1 250        accepts:asha check:asha check:asha take:asha:500
amount m1 500
state m1
calls
```

The first pin comes without a card, so it is refused and the bank is not asked. The bank's list shows one accept, two checks and one take.

## Understand The Problem

- Most calls are refused in most states, so the base class `Step` refuses and each state allows a little.
- The card and the wrong pins belong to the visit; they live in its state objects.
- `endVisit()` is the only place that chooses between ready and empty.

> **Note:** The bank comes in through the constructor, so a test bank can write down every call.

## Coming Up With The Solution

### Example 1: a machine beside a village market

The machine holds 300. A customer enters a wrong pin, and the counter in `NeedPin` is 1. She cancels, and that object is dropped. She inserts the card again: a new `NeedPin` starts at 0. The right pin leads to `NeedAmount`, 300 is paid, and the machine is empty.

**Why this example?** The counter went away together with the visit, without a line that resets it.

### Brute force

Keep `card`, `pinOk` and `wrong` as fields of the machine and test them at the top of every method. It can be right, but each of the ways a visit ends must reset all three.

### Optimal

Give each step a class. The machine passes the calls on, a state answers and puts the next state in place. Data of a visit is born and dropped with its objects, and the bank is called from one state only.

```text
  CashMachine ----------> «interface» Bank
  cash, step              accepts, check, block, take
      |  1
      v
     Step   (refuses every call)
      ^
      |
   +--+-----+-------------+
   |        |             |
 Empty    Ready         Visit (card, cancel)
                          ^
                          |
                   +------+-------+
                NeedPin(wrong)  NeedAmount
```

## Writing The Solution

Make one `CashMachine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) for a machine.

Common mistake: Leaving a flag like `pinOk` up when a visit ends. The next card then goes straight to the amount without a pin.

**Put data into the state that needs it, and it cannot outlive that state.**
