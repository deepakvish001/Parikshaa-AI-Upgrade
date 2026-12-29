## Problem

**Keep who owes whom, while the way of dividing a cost stays open.**

```text
Input                                   Output
8                                       yes
member asha                             yes
member ravi                             yes
member meena                            yes
equal same                              66
spend asha 100 same 3 asha ravi meena   -33
balance asha                            33
balance ravi
owes ravi asha
```

100 for three is 34, 33 and 33. Asha paid 100 and bears 34, so she is 66 ahead. Ravi's part, 33, is owed to her.

## Understand The Problem

- A split knows how to divide. It knows no names and no debts.
- The book knows names and debts. It does not know how a split thinks.
- The balances of all members always add up to 0. That is a good check of your code.

> **Note:** The book believes no split. It checks the number of parts and their sum itself, also for its own classes.

## Coming Up With The Solution

### Example 1: three friends on a day trip

Tara pays 50 for herself and Om, in equal parts: 25 each, and Om owes 25. Om pays 31 for the same two: 16 for Tara, 15 for himself. Now Om owes 25 − 16 = 9.

**Why this example?** Debts in both directions are kept apart, and only the question sets them off.

### Brute force

Put an `if` for equal, exact and percent into `addExpense`. It works for three ways. For the fourth you must open the book again, and the program's `FixedSplit` is never understood.

### Optimal

Give each way its own class behind `shares`. `addExpense` first checks the members, then asks for the parts, then checks them. Only then it changes anything, so a refused expense leaves no trace. One map holds a balance for each member, another a debt for each pair. A split copies the list it gets, because the caller goes on using it.

```text
      «interface»
         Split  <------------ ExpenseBook
  shares(total, count)  uses  addMember, addExpense
    ^     ^     ^     ^       balance, owes
    |     |     |     |         |
  Equal Exact Percent |         +-- balance of each member
  Split Split Split   |         +-- debt of each pair (from, to)
                 FixedSplit
               (the program's)
```

## Writing The Solution

Make one `ExpenseBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for an expense, O(1) for a question and the extra space is O(m²) for m members.

Common mistake: Changing balances while still checking. An unknown last name or a wrong sum then leaves half an expense in the book.

**Let others divide, but check the sum before you write.**
