## Problem

**Find the cheapest plan for a usage and pass on the plan's own reason.**

```text
Input                    Output
5                        added
use basic 1 10           added
pack family 200 300 20   basic 100 counted 50 minutes and 5 gb
advise 50 5              family 200 unused 50 minutes and 5 gb
advise 250 15            basic 420 counted 400 minutes and 2 gb
advise 400 2
```

For 50 minutes and 5 gb counting gives 100 and the pack gives 200. The answer is the whole quote of basic: its price and its reason.

## Understand The Problem

- A plan has two kinds of answer: a quote, or nothing when it is not possible.
- Nothing is not a price of 0. A free plan is possible, an impossible one is not cheap.
- The reason depends on the usage, so it is made together with the price.

> **Note:** Many strategies are asked here, not one, and their answers are compared.

## Coming Up With The Solution

### Example 1: two ways to send a parcel

Bus takes 40 and says "3 kg". Post takes 35 and says "2 days", but not above 2 kg. For 3 kg post answers nothing, and the result is "bus 40 3 kg".

**Why this example?** The cheaper way is not possible, and the reason comes from the one that won.

### Brute force

Let the adviser look at the kind of each plan, work out its price, and write the reason at the end. It is as fast. But every rule then stands in the adviser twice, once for the price and once for the reason.

### Optimal

`quote` returns an object that holds both. The adviser goes through the plans once, keeps the best quote with its name, and joins the text at the end. It knows neither packs nor minutes, only `price` and `reason`. So a plan can explain itself in words that the adviser has never seen, and a plan that is slow to ask or that counts is asked once.

```text
   Adviser ------------------> «interface» Plan
   add, remove, advise  0..*   quote(usage)
                                ^      ^      ^        gets
                                |      |      |  ---------> Usage
                        PayPerUse    Pack    Trial          minutes, gigs
                                             (the program's)
                                  returns
                        Plan ---------------> Quote (or nothing)
                                              price, reason
```

## Writing The Solution

Make one `Adviser`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) for an advice and the extra space is O(p).

Common mistake: Taking only the lowest price first and then asking the winner for its reason. The second question may cost time or give another answer.

**What belongs together should come back together, in one object.**
