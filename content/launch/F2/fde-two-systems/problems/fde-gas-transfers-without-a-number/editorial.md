## Problem

**Match receipts to bank lines by reference, and the rest by amount and near date, but only where no doubt is left.**

## Understand The Problem

A reference is proof. An amount and a date are only a hint: a refill costs the same for everybody, so 20 customers pay 90300 on the same day. The owner told us which mistake is worse. An open receipt costs a phone call, a wrong match costs a customer.

> **Note:** For any automatic matching, ask what a wrong match costs and what a missed one costs. The answer decides how strict the rule is.

## Coming Up With The Solution

**Strong evidence first, and what it matched is gone.** If a line already belongs to receipt 1 by reference, it must not be offered to receipt 2 because the amounts agree.

Now say 2 receipts of 90300 are open, and there is 1 line of 90300. **Why this example?** Seen from each receipt there is exactly 1 candidate, so both would take the same line, and 1 payment would close 2 bills. Only from the line's side do we see the doubt. So we count from both sides.

## Writing The Solution

The pairs come from a join on the amount and a range of dates. 2 window counts stand beside each pair, and both must be 1. `pay_ref <> ''` also drops NULL, since NULL <> `''` is not true. The second tab gets the same with `GROUP BY` from each side.

[[code-tabs]]

## Testing / Reflection

In the second sample 201 and 202 share line 11, so both go to a person.

**Time complexity:** about `O(R log B + K log K)` for `R` receipts, `B` lines and `K` candidate pairs.

**Common mistakes:** joining `''` with `''`, offering matched lines again, counting from 1 side only, and taking money that came before the receipt.
