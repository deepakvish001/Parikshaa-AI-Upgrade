## Problem

**How can a chain of calls keep working on the real account, and even switch accounts?**

```text
Input                 Output
2 2                   1 5
10 20                 2 29
1 3 d 5 w 100 t 2 8   5 29
1 2 r 2 d 1
```

The deposit makes 15, the withdrawal of 100 is refused, and the transfer takes 8 plus the fee 2 from account 1. The second chain asks who is richer, account 2 has 28, so the deposit of 1 lands there.

## Understand The Problem

- Every function returns a reference, never a copy.
- A refused operation still returns the account, so the chain goes on.

> **Note:** a transfer to yourself is recognised by the address, not by the amount.

## Coming Up With The Solution

### Example 1: a chain that changes accounts

Accounts hold 4 and 9. The chain `r 2 t 1 7` starts on account 1, moves to account 2 because 9 > 4, then sends 7 back: account 2 has 9 - 9 = 0 and account 1 has 11.

**Why this example?** after `richer` the transfer is paid by the account returned, not the one the line began with.

### Brute force

Store balances in a list and keep an index of the current account. It gives the same answers, but every caller must track the index himself.

### Optimal

`this` points to the object of the call, so `return *this` gives that very object back as `Account&`. `richer` returns one of two existing objects, `other` or `*this`. In `transfer`, `&to == this` means the sender and receiver are one account.

## Writing The Solution

Make one `Account`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(sum of k) and the extra space is O(n).

Common mistake: charging the fee on a transfer to yourself, or checking `x` without the fee.

**Return `*this` by reference and the chain stays on the real object.**
