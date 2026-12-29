`n` teams stand in a row, and team `i` has strength `a[i]`. At the start every team is its own alliance. In one step, two alliances **next to each other** join into one, and this costs a prize:

`prize = (the strongest team in the left alliance) × (the strongest team in the right alliance)`.

The joined alliance takes their place. This goes on until **one** alliance is left, and you choose which neighbouring pair joins at each step.

**Print the smallest possible total prize** (`0` with only one team).

For example, with the strengths `6 2 4 5`: `2` joins `4` (prize `2 × 4 = 8`), then that alliance joins `5` (`4 × 5 = 20`), then `6` joins the rest (`6 × 5 = 30`). The total is `58`, and no plan is cheaper.

Write the function `leastPrize(a)` (in Python and C: `least_prize`), which returns the smallest total. With up to `100000` teams, trying the plans one by one is impossible, and even a dynamic program over all stretches of teams is far too slow.
