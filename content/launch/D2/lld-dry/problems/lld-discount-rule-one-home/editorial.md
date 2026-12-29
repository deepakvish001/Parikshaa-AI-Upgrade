## Problem

**Let three operations share one rule object, and let old bills keep theirs.**

```text
Input            Output
8                320
bulk 300 20      1
add rice 400 1   0
cart             320
checkout         320
cart             0
paid 1
refund 1 rice
paid 1
```

400 reaches the limit of 300, so 80 comes off and 320 is the answer for cart and bill. Without the rice the bill's goods cost 0, so all 320 go back.

## Understand The Problem

- One question is asked in three places: the price of these lines under this rule.
- The rule may change, but a bill is a promise already made.
- A refund compares money paid with the price of what stays.

> **Note:** The rule is a strategy: an object that is handed in and can be swapped.

## Coming Up With The Solution

### Example 1: a kirana shop on the last day of an offer

The rule is 25 % from 200 on. Rice for 180 and tea for 40 make 220, and 165 is paid. Then the shop changes to 10 % from 100 on. The tea comes back. The rice alone costs 180 under the bill's rule, more than the 165 paid, so 0 is returned.

**Why this example?** Two traps meet here: the changed rule and the lost discount.

### Brute force

Keep the three copies and edit all of them for every offer. The first forgotten copy lets the cart promise one price and the refund use another. The program's own `FlatRule` never gets a say.

### Optimal

`price(lines, rule)` is written once. `Shop` holds the rule of today and passes it on. `Bill` stores the rule at checkout, so it can answer a refund on its own. A new kind of rule is a new class, and nothing else changes.

```text
   Shop -----------------------> «interface» DiscountRule
    changeRule, add       1       amountOff(goods)
    cartTotal, checkout             ^           ^
    paid, refund                    |           |
     |                          BulkRule     FlatRule
     | 0..*                        ^      (the program's own)
     v                             |
   Bill ---------------------------+
    lines, paid, rule      1   the rule of the day it was made

   price(lines, rule): used by cartTotal, checkout and refund
```

## Writing The Solution

Make one `Shop`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a question about k lines and the extra space is O(all lines).

Common mistake: Sharing too much: letting old bills read the shop's current rule. The code is short, and yesterday's customer gets the wrong money.

**Write a rule once, and let each bill remember which rule it was given.**
