A shed has `n` bags of wheat, and bag `i` weighs `w[i]` kilograms. A chakki grinds them in **rounds**, as long as there are **at least two** bags.

In each round take the **two heaviest** bags, with weights `x ≥ y`, and grind them together until the lighter one is used up:

- if `x = y`, both are used up and nothing goes back;
- if `x > y`, a bag with the remaining `x − y` kilograms goes **back into the shed**.

**Print the number of rounds, and the weight of the bag left at the end** (`0` if no bag is left).

For example, with bags `6 3 9 5 3`: round 1 takes 9 and 6 and puts back 3; round 2 takes 5 and 3 and puts back 2; round 3 takes 3 and 3, which are equal. Three rounds, and the bag of 2 kilograms is left.

Write a function `millBags(w)` (in Python and C: `mill_bags`) that returns both numbers. There can be 100000 bags, so the two heaviest must be found quickly in every round.
