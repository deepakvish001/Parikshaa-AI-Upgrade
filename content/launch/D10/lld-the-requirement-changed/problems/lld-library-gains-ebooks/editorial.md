## Problem

**Lend things that end in different ways through one library.**

```text
Input               Output
10                  yes
library 2           yes
paper gita 1        ok
ebook atlas 1 5     ok
lend asha gita 1    none
lend asha atlas 2   gita:15 atlas:9
lend ben atlas 3    0
loans asha 4        ok
back asha atlas 5   6
lend ben atlas 5
back asha gita 18
```

Asha holds the only seat of the atlas, so Ben waits until day 5. The paper book comes back three days late and costs 6.

## Understand The Problem

- The old library knows 14 days, 2 rupees and a number of copies. All three are facts about paper.
- Nobody calls the library when an e-book ends. The end is seen only when somebody asks with a day.
- Limits and late readers are rules about members. They stay in the library.

> **Note:** An e-book loan can never be late: once its due day is over, it is not open.

## Coming Up With The Solution

### Example 1: a reader with a limit of one

Dev takes an e-book on day 10, due on day 17. On day 17 he is refused with `limit`. On day 18 the loan answers that it is not open, the list is empty, and he may take a paper book.

**Why this example?** Nothing happened between the two days, only the question changed.

### Brute force

Put an `if` for e-books in `lend`, `giveBack` and `loans`. Each new kind must be remembered three times, and the program's game cannot be added at all.

### Optimal

`Item` makes a `Loan`, and the loan knows when it is open and what a return costs. An item counts its own open loans. `Library` keeps member, title and loan, drops what is not open today, and then applies its own rules in order. The item is asked last, because its yes uses something up.

```text
  Library --------------> «interface» Item --makes--> «interface» Loan
  addItem, lend    0..*   title                       due
  giveBack, loans         lend(day)                   isOpen(day)
     |                      ^   ^   ^                 giveBack(day)
     | open loans 0..*      |   |   |                   ^   ^   ^
     +----------------------|---|---|-------> Loan      |   |   |
                            |   |   |                   |   |   |
                    PaperBook Ebook BoardGame   PaperLoan   |   |
                                                     EbookLoan  |
                                                          GameLoan
  BoardGame and GameLoan belong to the program
```

## Writing The Solution

Make one `Library`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l) for a call, with l open loans and the extra space is O(l).

Common mistake: Giving `Ebook` a return that does nothing and leaving the old counting in place. Then the seat and the reader's limit stay taken after the loan has ended.

**Put a rule where the thing it speaks about lives.**
