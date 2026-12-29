## Problem

**For every plan, list the stretches of days with two different prices or with none.**

## Understand The Problem

A list of bad pairs is easy to write and useless to Devika: with three offices one bad week can come from five pairs. She repairs days, so the answer must speak in days.

> **Note:** Ask whether an overlap at the same price is a mistake. Here it is not. Reporting those would bury the real ones.

## Coming Up With The Solution

Take one plan: a row for all of 2027 at 499, a row for ten days of February at 499, and one for May at 399. **Why this example?** The short February row ends early. Compared only with it, the days until May look empty, though the long row covers them.

So do not compare rows with rows. Prices can change only where a row starts or on the day after one ends. Cut the plan at these days: January, ten days of February, until the end of April, May, the rest. Inside a piece the same rows hold all the time. Count them: none means `'no price'`; a lowest price below the highest means `'two prices'`. May is the only bad piece here.

One clash can be cut into several pieces by other rows. Neighbouring pieces with the same judgement are joined again.

## Writing The Solution

Use half-open pieces: first day, and the day after the last. An open end becomes a far date and turns back into NULL at the end. The backwards rows come in through `UNION ALL`.

[[code-tabs]]

## Testing / Reflection

Test rows that share exactly one day, rows that only touch, three prices at once, and two open rows. **Time complexity:** `O(K * K)` for a plan with `K` rows, because each piece looks at the plan's rows; the pairs need as much.
