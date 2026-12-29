## Problem

**Let expenses and rates change after the fact, and still give the right balances for any day.**

```text
Input                                       Output
9                                           yes
book plain 3 asha ben chitra                yes
rate usd 1 80                               60 -30 -30
add lunch 2 asha 90 inr 3 asha ben chitra   60 170 -230
add cab 3 ben 5 usd 2 ben chitra            yes
balances 2                                  60 290 -350
balances 3                                  5 4
edit cab 3 4 1 chitra
balances 3
history cab
```

The cab is 5 dollars at 80, so 400. After the edit it is 320 with one sharer, and Chitra goes from -230 to -350.

## Understand The Problem

- The old book kept only sums. A sum cannot tell which part came from which expense.
- Amounts are never overwritten, so `history` is simply the list that is already there.
- `rates` is handed in. The book asks it and never looks which class it is.

> **Note:** The rate belongs to the day of the expense, not to the day of the question.

## Coming Up With The Solution

### Example 1: a hostel trip

Dev pays 3 dollars on day 2 for himself and Esha, at 50: 150, so 75 each. On day 6 the rate of day 2 is corrected to 60. The next question gives 180 and 90 each, with no other step.

**Why this example?** The correction touches no expense, yet the balances must move.

### Brute force

Keep the running sums and undo the old split before each edit. That is one opposite step for edits, one for removals, one for rates, and still no answer for an earlier day.

### Optimal

`Expense` holds its day, amounts and sharers and knows how to split itself. `RateTable` knows only rates. `ExpenseBook` checks what is allowed and goes over the expenses that count. Each new rule has one home, and nothing is stored twice.

```text
  ExpenseBook ----------------> «interface» Rates
  add, edit, remove             rateOn(currency, day)
  balances, history                 ^          ^
      |                             |          |
      | owns 0..*               RateTable   FeeRates
      v                         setRate     (the program's)
  Expense
  day, payer, currency, sharers, amounts
```

## Writing The Solution

Make one `ExpenseBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e · (n + r)) for `balances` and the extra space is O(e · n).

Common mistake: Turning the amount into rupees inside `add`. It looks right until the rate of that day is corrected or the expense moves to another day.

**Store what happened, and work out what follows from it.**
