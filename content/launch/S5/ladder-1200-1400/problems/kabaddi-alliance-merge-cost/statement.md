The villages along a canal near Sonipat each have a kabaddi team. The `n` teams stand in a row, in the order of their villages, and team `i` has a **strength** `a[i]`. The panchayat wants one big district team, so the teams join into **alliances**, step by step.

At the start, every team is an alliance of its own. In one step, two alliances that stand **next to each other** in the row join into one. Before they join, they play a friendly match, and the panchayat pays a prize for it:

`prize = (the strongest team in the left alliance) × (the strongest team in the right alliance)`.

The joined alliance takes their place in the row. The steps go on until only **one** alliance is left. The panchayat may choose which neighbouring pair joins at each step.

**Print the smallest possible total prize.** With only one team, nothing joins, and the total is `0`.

For example, with the strengths `6 2 4 5`, a cheapest plan is: `2` joins `4` (prize `2 × 4 = 8`), then that alliance joins `5` (its strongest team is `4`, so the prize is `4 × 5 = 20`), and finally `6` joins the rest (`6 × 5 = 30`). The total is `58`, and no plan is cheaper.

Write the function `leastPrize(a)`, which returns the smallest total. In Python and C the name is `least_prize`. With up to `100000` teams, trying the plans one by one is impossible, and even a dynamic program over all stretches of teams is far too slow.
