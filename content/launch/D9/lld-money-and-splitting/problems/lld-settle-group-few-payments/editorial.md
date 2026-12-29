## Problem

**Keep the balances of a group, and let a class that can be exchanged turn them into payments.**

```text
Input                              Output
8                                  ok
group trip                         ok
join asha                          ok
join bala                          ok
join charu                         charu>asha:34 bala>asha:33
spend asha 100 3 charu asha bala   charu>asha:34 bala>asha:33
suggest                            0
settle
balance asha
```

asha paid 100 for three. charu carries 34, bala 33, so both pay asha, the bigger debt first. `suggest` and `settle` show the same list, but only `settle` records it.

## Understand The Problem

- The sum of all balances is always 0, because every call adds and takes the same amount.
- A plan is only a list. It becomes money when the group records it.
- Members with balance 0 are in the map too; a planner may need their names.

> **Note:** Each payment of step 2 brings at least one person to 0, so there are never more payments than members less one.

## Coming Up With The Solution

### Example 1: four friends after a cinema evening

Balances: asha -40, bala -10, charu 40, dev 10. asha owes 40 and charu is to receive 40, so they are a pair. Then bala pays dev 10. Two payments, and all are at 0.

**Why this example?** Two exact pairs save a payment that a common cashier would need.

### Brute force

Put the search for payments into `Group`. It works until one group wants another plan. Then an `if` grows inside the class that guards the money.

### Optimal

Two jobs, two classes. `Group` knows who is a member, checks each call and changes balances in one place. `FewPayments` gets numbers and returns payments, so it can be exchanged and tested alone. `settle` is `suggest` followed by `pay`, so there is one way to record money.

```text
    Group  --------------------->  «interface» Planner
  join, spend, pay, leave   1      plan(balances) : payments
  balance, usePlanner                 ^             ^
  suggest, settle                     |             |
     |                           FewPayments   FirstCollects
     | returns 0..*                            (the program's)
     v
  Payment (payer, receiver, amount)
```

## Writing The Solution

Make one `Group`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m^3) for a plan and the extra space is O(m).

Common mistake: Handing the planner the group's own map. With a tidy planner nobody notices. The first planner that empties its map as it works empties the group.

**Give a helper a copy of your data, and change the data yourself.**
