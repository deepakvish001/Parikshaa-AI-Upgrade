The harbour of Karwar is renumbering its fishing boats. The boat with number `x` gets the new number `x + k`. A number is painted digit by digit, without leading zeros, and painting the digit `d` costs `cost[d]` rupees. The **price** of a number is the sum of the costs of its digits.

**Count the old numbers `x` with `lo ≤ x ≤ hi` whose new number is strictly cheaper to paint than the old one**, that is, `price(x + k) < price(x)`.

Write the function `cheaperBoats(cost, lo, hi, k)` (in Python and C: `cheaper_boats`) that returns this count.
