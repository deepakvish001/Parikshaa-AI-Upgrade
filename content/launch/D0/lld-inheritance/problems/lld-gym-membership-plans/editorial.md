## Problem

**Write three kinds of plan so that only the price is written three times.**

```text
Input              Output
6                  gold 3 1500
plain gold 500     300
student asha 301   4800
describe gold 3
price asha 2
yearly ravi 400
price ravi 14
```

`gold` pays 500 for each of 3 months. `asha` pays 150 for each of 2, and `ravi` pays 12 fees for 14 months.

## Understand The Problem

- `monthlyFee()` is the fee without any discount, also for a student.
- The fee may change after the plan was made.
- `describe` is asked on children too, and must show their price.

> **Note:** This is inheritance used well: the child is a plan in every way, with one answer of its own.

## Coming Up With The Solution

### Example 1: a student plan of 90

`describe(2)` is found in `Plan`. It calls `price(2)` on the object, which is a `StudentPlan`, so 45 times 2 is worked out and the text ends in 90. After `setMonthlyFee(60)` the same call ends in 60.

**Why this example?** One `describe` gives the right text for a class that never wrote it.

### Brute force

Write three full classes. Each has the name, the fee, the setter and `describe`. The day the text changes, three places must change, and one is forgotten.

### Optimal

Put the name, the fee and `describe` in `Plan`. A child extends `Plan` and replaces `price`, asking the parent for the fee each time. `describe` calls `price` on the object, so the child's own answer is used, also for the program's `TrialPlan`.

```text
                      Plan
        monthlyFee, setMonthlyFee, price
             describe (calls price)
          ^            ^             ^
          |            |             |
     StudentPlan   YearlyPlan   TrialPlan
        price        price      price (the program's)
```

## Writing The Solution

Make one `Plan`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1) for a plan.

Common mistake: Working out fee times months again inside `describe`, or storing the halved fee in the constructor. The first ignores the child, the second ignores a change of the fee.

**Let the parent say what is the same and let the child say only what is different.**
