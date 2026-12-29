## Problem

**Let a counter change the rule for its prices while it is running.**

```text
Input          Output
5              170
flat 1 30      170
bill 1 200     86
earned 1
percent 1 10
bill 1 95
```

The first bill is made with 30 off and gives 170. The second is made with 10 % off and gives 86. Each bill uses the offer of its own moment.

## Understand The Problem

- `Offer` is a promise: whoever has `priceAfter` can be used at a counter.
- The offer belongs to one counter object, not to the class, so two counters can differ.
- What was paid is paid: `earned` adds up answers, it does not work them out again.

> **Note:** This is the strategy pattern: one job, several ways to do it, and the way is an object that you can swap.

## Coming Up With The Solution

### Example 1: a juice stall before and after four o'clock

Until four there is no offer, and a glass for 40 costs 40. At four the stall sets 15 flat off, and the same glass costs 25. The stall has earned 65.

**Why this example?** The sum shows that the first glass keeps its old price after the change.

### Brute force

Keep the kind of offer as a word in `Counter` and write an `if` for each kind. It is right for three kinds. A fourth kind means opening `Counter` again, and the program's `HalfAbove` is never understood.

### Optimal

Each rule is a small class with `priceAfter`. `Counter` has exactly one of them in a field and passes the total on. So the counter knows about bills and earnings, the offer knows about prices, and each can change without the other. A subclass of `Counter` for each offer would not do: an object cannot change its class at four o'clock.

```text
   Counter ----------------> «interface»
   setOffer, bill,      1       Offer
   earned                  priceAfter(total)
                            ^    ^    ^    ^
                            |    |    |    |
                      NoOffer    |    |    HalfAbove
                           FlatOff    |    (the program's)
                                PercentOff
```

## Writing The Solution

Make one `Counter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(1).

Common mistake: Keeping the totals and working out the earnings with the present offer. It looks tidy, and every change of offer rewrites the past.

**When a rule changes while the program runs, put the rule in an object and change the object.**
