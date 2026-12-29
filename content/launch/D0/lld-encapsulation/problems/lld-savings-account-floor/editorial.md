## Problem

**Keep one rule true for the whole life of an account: the balance is never below the floor.**

```text
Input               Output
6                   400
open asha 500 100   no
available asha      yes
withdraw asha 401   100
withdraw asha 400   0
balance asha
available asha
```

400 of the 500 are above the floor of 100. The call for 401 is refused without a change, so 400 still works and leaves exactly 100.

## Understand The Problem

- The rule joins two numbers, so it can be broken from two sides: by taking money out, or by lifting the floor.
- A call that is refused must leave the account as it was.
- Every account carries its own floor; nothing is shared between them.

> **Note:** A rule that holds before and after every call is called an invariant.

## Coming Up With The Solution

### Example 1: a hostel mess deposit

An account opens with 90 and a floor of 30, so 60 is available. The floor goes up to 70: allowed, since 70 is not above 90, and 20 is available. A withdrawal of 25 is refused. One of 20 leaves 70, right on the floor.

**Why this example?** It shows both doors to the same rule.

### Brute force

Leave `balance` open for everybody and write the check wherever money is taken. Each new screen or report has to repeat it. The first place that forgets it leaves an account below its floor, and nobody can say who did it.

### Optimal

Put both numbers inside the object, where only its own methods reach them. There are three methods that change something, so there are three places to check. Each looks at the rule first, returns `false` if it would break, and only then changes one number. `available()` is worked out from the two numbers, so it can never be out of date, and `withdraw` uses it instead of repeating the sum.

```text
  the program             SavingsAccount
  many accounts  ----->   - balance   (hidden)
                          - floor     (hidden)
                          -----------------------------
                          deposit, withdraw, setFloor
                          balance, available
                          always: 0 <= floor <= balance
```

## Writing The Solution

Make one `SavingsAccount`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) for an account.

Common mistake: Checking only in `withdraw`. Then `setFloor` can lift the floor above the balance, and `available()` turns negative. A negative amount is a second open door: it makes `withdraw` add money.

**Let the object that holds the data also hold the rule about it.**
