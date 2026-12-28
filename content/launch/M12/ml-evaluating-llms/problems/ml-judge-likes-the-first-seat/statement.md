A cab app has a **new** chat helper and an **old** one. For each of `n` questions a judge sees both replies side by side and says which seat holds the better one. Some judges lean to a seat, whoever sits there. So every pair is shown twice:

- in **round 1** the new helper sits in seat 1 and the old one in seat 2;
- in **round 2** they have changed seats: the old one sits in seat 1.

There are `J` judges. `round1` and `round2` have shape `(J, n)`. Each verdict is `1` or `2` (the seat that won), `0` for a tie, or `-1` when the judge gave no answer.

For one judge and one round, the new helper's **share** is its points divided by the number of answers in that round: 1 point for a win, half a point for a tie, and `-1` counts nowhere. We believe that a judge's lean works like this: the true share of the new helper is $w$, and whoever sits in seat 1 gets $b$ on top of it, taken from the other seat. So

$$\text{share}_1 = w + b \qquad \text{share}_2 = w - b$$

**Write `judge_report(round1, round2)`.** Return five arrays of length `J`:

1. `new_steady`: the number of pairs the new helper won in **both** rounds;
2. `old_steady`: the number of pairs the old helper won in both rounds;
3. `same_seat`: the number of pairs where the same **seat** won both times;
4. the fair share $w$;
5. the lean $b$.

A judge with no answer at all in one of the rounds cannot be checked: give `-1` for $w$ and `0` for $b$. The three counts are still counted (and are 0). Do not change the inputs.
