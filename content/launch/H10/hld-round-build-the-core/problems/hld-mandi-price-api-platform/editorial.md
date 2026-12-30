## Problem

**Sell an API: know who calls, hold each account to its plan, and bill every unit once.**

```text
Input
14
{"grace": 100, "plans": {"shop": {"fee": 5000, "free": 10, "price": 1000, "rate": 2}}}
open app shop
make_key 0 app
make_key 0 app
call 5 k1 q1 7
call 6 k2 q2 7
call 7 k1 q3 1
call 8 k2 q1 7
replace 10 k1
call 70 k1 q3 7
call 110 k1 q4 1
replace 111 k1
bill app 0
bill app 1

Output
k1
k2
q1 ok
q2 ok
q3 slow down
q1 ok
k3
q3 ok
q4 bad key
no key
app total 5011 k1=7 k2=4
app total 5000
```

`q1` and `q2` fill the rate of minute 0. The repeat of `q1` costs nothing. `q3` is accepted a minute later. The charge of 11 paise splits into 7.33 and 3.66: 7 and 3 first, and the last paisa goes to the larger loss.

## Understand The Problem

- The rate and the request ids belong to the account, the units to the key.
- A refused call leaves no trace, so its repeat is a new call.
- A plan has a first month, and past months keep the plan they had.

> **Note:** The order of the checks is a promise. A repeat comes before the rate, because its work was already done and paid.

## Coming Up With The Solution

### Example 1: three teams and ten paise

Three keys use the same units, and the charge is 10. Each share is 3.33. Rounded one by one they make 9, rounded up 12. Round down to 3, 3, 3, see that 1 is missing, and give it to the key made first: 4, 3, 3.

**Why this example?** The customer adds the lines up. A bill off by one paisa brings a letter, and trust goes with it.

### Brute force

Keep only the accepted calls and count them again for each question. With 4000 lines every call reads up to 4000 old ones.

### Optimal

Keep a counter with its minute for each account, a set of request ids for each account, and units by account, month and key. The bill finds the plan of that month, works out one charge for the whole account, then shares it with `divmod`. The remainders say who gets the missing paise.

## Writing The Solution

Make one `Platform`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call, O(keys) per bill and the extra space is O(accepted requests + keys · months).

Common mistake: Pricing each key on its own and adding up. Then the free units and the rounding are applied several times, and making one more key changes the price.

**Work out the total once, and make the lines follow it.**
