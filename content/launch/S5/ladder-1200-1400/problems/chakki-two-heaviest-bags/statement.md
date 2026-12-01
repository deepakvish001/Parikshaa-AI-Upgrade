Ramdeen runs the flour chakki in his village. Before Diwali, `n` bags of wheat are waiting in his shed, and bag `i` weighs `w[i]` kilograms.

His old chakki works in **rounds**. In each round he takes the **two heaviest** bags in the shed, with weights `x ≥ y`, and pours them into the chakki together. The chakki grinds both until the lighter bag is used up:

- if `x = y`, both bags are used up and nothing goes back;
- if `x > y`, the lighter bag is used up, and a bag with the remaining `x − y` kilograms goes **back into the shed**.

He keeps going while there are **at least two** bags in the shed.

**Print the number of rounds, and the weight of the bag left at the end.** If no bag is left, print `0` as the weight.

For example, with bags `6 3 9 5 3`: round 1 takes 9 and 6 and puts back 3; round 2 takes 5 and 3 and puts back 2; round 3 takes 3 and 3, which are equal. Three rounds, and the bag of 2 kilograms is left.

Write a function `millBags(w)` (in Python and C: `mill_bags`) that returns both numbers. There can be 100000 bags, so the two heaviest bags must be found quickly in every round.
