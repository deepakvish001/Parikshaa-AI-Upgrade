## Problem

**Let a person and a team of any depth take the same raise, for everybody or for nobody.**

```text
Input                 Output
10                    yes
team shop 1000        yes
person asha 300 500   550
person ravi 250 400   55
add asha shop         yes
add ravi shop         605
cost shop             330
more shop 10
raise shop 10
cost shop
cost asha
```

The raise costs 30 and 25 rupees. 550 + 55 fits into 1000, both people agree, so both get it and the team costs 605.

## Understand The Problem

- `raiseCost` and `canRaise` are questions. They must leave every pay as it is.
- Rounding belongs to each person, so a team adds up answers and never works with percent.
- A unit may say no by a rule that the team has never heard of.

> **Note:** This is the Composite pattern with a change in it, not only with questions. Changes need the asking first.

## Coming Up With The Solution

### Example 1: a small workshop

A budget of 330 holds two people at 100 and 200, the second with a most of 205. For 10 % the budget is just enough: 330. The second person would need 220 and says no. Nobody gets anything, and the cost is still 300.

**Why this example?** The budget said yes and one person said no. Both must be asked.

### Brute force

Walk over the team, give each his raise and stop at the first no. The people before him already have more pay. Taking it back is hard, because after rounding down the old pay cannot be worked out again.

### Optimal

Put the asking and the giving into two methods of the same interface. A team can take a raise when its own budget allows it and every unit agrees; an inner team asks its own people in the same way. Only then does it pass on `giveRaise`, and now nobody can refuse.

```text
              «interface»
                 Unit <------------------+
  cost, raiseCost, canRaise, giveRaise   | 0..*
       ^           ^           ^         |
       |           |           |         |
    Person        Team      Agency (the program's)
   pay, most     budget                  |
                   |                     |
                   +---- add(unit) ------+
```

## Writing The Solution

Make one `Team`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d) for a raise and the extra space is O(n).

Common mistake: Checking the team's own budget and going straight to the giving. The first person at his limit leaves the team half raised.

**Ask the whole tree first, change it afterwards.**
