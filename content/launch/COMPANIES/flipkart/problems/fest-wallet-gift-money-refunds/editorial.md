## Problem

**Write a wallet with cash and gift money that answers seven kinds of command, including part refunds.**

```text
Input         Output
8             OK
OPEN 7        OK
GIFT 7 50     OK
ADD 7 200     OK 50 30
PAY 1 7 80    OK 10 30
REFUND 1 40   200 10
BALANCE 7     ERR NO_USER
SEND 7 9 10   ERR LOW_BALANCE
PAY 2 7 500
```

User 7 has 50 of gift money and 200 of cash. The payment of 80 takes the gift money first, so it uses 50 gift and 30 cash. The refund of 40 goes the other way: 30 cash, then 10 gift. The balance is then 200 cash and 10 gift. User 9 does not exist, and 500 is more than user 7 has.

## Understand The Problem

- A user is known only after `OPEN`.
- A payment keeps its own record, because refunds refer to it by its number.
- Every command prints one line, and a failed command changes nothing.

> **Note:** The two orders are opposite: paying spends gift money first, refunding returns cash first.

## Coming Up With The Solution

### Example 1: two refunds of one payment

A user has 30 gift and 30 cash and pays 50: that is 30 gift and 20 cash. A refund of 15 returns 15 cash, so the payment still holds 5 cash and 30 gift. A refund of 10 then returns those 5 cash and 5 gift. Now 25 gift is left in the payment, so a refund of 26 fails.

**Why this example?** The second refund crosses from cash to gift inside one command, which a single flag per payment cannot express.

### Brute force

Keep only a list of all money changes and add them up whenever a balance is needed. With 30000 commands this is hundreds of millions of steps, too slow.

### Optimal

Keep two maps. The first gives the cash and gift money of each user. The second gives, for each successful payment, the user and the cash and gift parts not yet returned. Each command checks its errors in the table order and only then changes the numbers. For a payment, `g = min(a, gift)` and `c = a - g`. For a refund, `c = min(a, cash)` uses the cash part and `g = a - c`.

## Writing The Solution

Read the input, call `pay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-wallet-gift-money-refunds-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: recording the payment number before the balance check, so that a failed payment blocks its number for ever.

**Check every error first, change the state afterwards, and store on each record what a later command will ask about.**
