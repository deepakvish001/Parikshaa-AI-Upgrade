Meera packs puzzle kits. She has `n` puzzles; puzzle `i` weighs `a_i` grams and costs `b_i` rupees. A kit holds exactly `k` different puzzles. The empty box weighs `P` grams and costs `Q` rupees.

The courier's bill for a kit is the full weight multiplied by the full cost: `(P + A) × (Q + B)`, where `A` is the sum of the weights `a_i` in the kit and `B` is the sum of the costs `b_i` in the kit.

**Find the smallest bill among all kits of exactly `k` puzzles.**

Write the function `smallestProduct(n, k, P, Q, a, b)` (in Python and C: `smallest_product`) that returns the smallest bill.
