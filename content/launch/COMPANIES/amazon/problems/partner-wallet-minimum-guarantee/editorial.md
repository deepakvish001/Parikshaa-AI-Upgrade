## Problem

**Build a wallet store where a bonus and a minimum guarantee for everyone are fast.**

```text
Input       Output
0 8         OK
OPEN 7 20   OK
OPEN 3 50   2
BONUS 5     1 15
FLOOR 40    40
BAL 7       OK
OPEN 9 10   2 40
FLOOR 45    145
TOTAL
```

Wallets 7 and 3 hold 20 and 50, and the bonus makes them 25 and 55. FLOOR 40 raises only wallet 7, by 15. Wallet 9 opens with 10. FLOOR 45 raises wallet 7 by 5 and wallet 9 by 35, which is 40 in total. The balances 45, 55 and 45 add up to 145.

## Understand The Problem

- `FLOOR` must report both the number of raised wallets and the money added.
- A wallet opened after a bonus or a floor is not touched by it.
- Failed commands change nothing.

> **Note:** Visiting wallets for BONUS or FLOOR is what must be avoided.

## Coming Up With The Solution

### Example 1: two wallets that become one group

Open wallets with 1 and 4. FLOOR 6 pops both values, counts 2 wallets and adds 5 + 2 = 7. They are now one group of size 2 with value 6. BONUS 3 changes only the shared offset. FLOOR 10 pops this single group, counts 2 and adds 2 · 1 = 2.

**Why this example?** The second floor does one step for two wallets. With a thousand wallets it would still be one step.

### Brute force

Keep a list and visit every open wallet for BONUS, FLOOR and TOTAL. With 150000 wallets and 40000 floors this is 6 billion visits. Even a tight array loop, with the bonus kept as one shared number, is too slow for that.

### Optimal

Store each value as balance minus the sum of all bonuses, so a bonus changes one number. Raised wallets become equal and stay equal, so treat them as one group with a size. Keep groups in a min-heap. FLOOR pops every group below the target, adds up sizes and money, and links them to one new group. A wallet finds its group by following links, as in union-find. A PAY takes the wallet out by lowering the size and making a new group. Each starting wallet and each command creates at most one group, and each group is popped once.

## Writing The Solution

Make one `WalletBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:partner-wallet-minimum-guarant-run]]

The time complexity is O((n + q) log(n + q)) and the extra space is O(n + q).

Common mistake: putting raised wallets back one by one. Then the next FLOOR pays for all of them again.

**Things that became equal can be handled as one thing until somebody separates them.**
