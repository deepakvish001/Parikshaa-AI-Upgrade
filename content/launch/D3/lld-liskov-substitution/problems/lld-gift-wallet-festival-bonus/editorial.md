## Problem

**Make each wallet promise only what it can keep, so that a bonus never meets a refusal.**

```text
Input           Output
7               120
open asha 100   50
gift ravi 50    paid
bonus 20        0
balance asha
balance ravi
pay ravi 50
balance ravi
```

The bonus reaches asha, who goes from 100 to 120. ravi keeps his 50, and paying 50 leaves 0.

## Understand The Problem

- `Rechargeable` is a promise about every wallet that carries the name.
- The program trusts it: it asks for the promise, not for the class.
- A gift wallet keeps the promise of `Wallet` completely.

> **Note:** This is Liskov substitution: a child must be usable wherever its parent is expected.

## Coming Up With The Solution

### Example 1: a small stall

A rechargeable wallet holds 8 and a gift wallet 6. After a bonus of 5 they hold 13 and 6. A payment of 7 passes on the first and is refused on the second, which still holds 6.

**Why this example?** One bonus and one payment show both promises, the one that is shared and the one that is not.

### Brute force

Keep the old child and check for `GiftWallet` before each recharge. It works at the first counter. The second counter, written by someone who trusted `Rechargeable`, gets the exception.

### Optimal

Make `GiftWallet` a plain `Wallet`. Now nobody can even ask it to recharge. The balance and the careful `pay` are needed twice, so they move into `Purse`, and each wallet owns one. This shares the code without sharing a promise.

```text
      «interface» Wallet
      balance, pay
        ^            ^
        |            |
   GiftWallet   «interface» Rechargeable
        |         recharge
        |            ^
        |            |
        |       RechargeWallet
        |            |
        +--> Purse <-+     each wallet owns one Purse
```

## Writing The Solution

Make one `GiftWallet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) for a bonus and the extra space is O(w).

Common mistake: Replacing the exception with an empty `recharge`. The program no longer stops, but the wallet still lies: it is on the list, and the bonus is lost without a word.

**Inherit when you can keep every promise of the parent, not when you only want its code.**
