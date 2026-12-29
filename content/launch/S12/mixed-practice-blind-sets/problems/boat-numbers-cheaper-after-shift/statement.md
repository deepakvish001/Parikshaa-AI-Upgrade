**Count the numbers `x` with `lo ≤ x ≤ hi` for which `price(x + k) < price(x)`**, that is, the new number is strictly cheaper to paint than the old one.

- Boat number `x` gets the new number `x + k`.
- A number is painted digit by digit, without leading zeros.
- Painting the digit `d` costs `cost[d]` rupees.
- The **price** of a number is the sum of the costs of its digits.

Write the function `cheaperBoats(cost, lo, hi, k)` (in Python and C: `cheaper_boats`) that returns this count.
