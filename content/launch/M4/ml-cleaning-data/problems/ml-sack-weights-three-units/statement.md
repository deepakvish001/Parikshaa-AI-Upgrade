Nafisa runs the godown of a kirana chain in Patna. Three men write the stock register: one in kilograms, one in grams, one in maunds of 40 kg. Some lines hold only a number and no unit.

You get two tables. `factor[u]` is how many kilograms one unit of kind `u` is. `usual[i]` is the usual weight, in kilograms, of one sack of item `i`.

Entry `j` of the register has a number `weight[j]`, a unit `unit[j]` and an item `item[j]`:

- If `unit[j]` is 0 or more, the weight is `weight[j] * factor[unit[j]]` kilograms.
- If `unit[j]` is `-1`, the unit was not written. Read the number in **every** unit and take the unit whose weight is nearest to the item's usual weight, **as a ratio**. For a weight $k$ in kilograms and the usual weight $s$,

$$\text{far} = \max(\frac{k}{s}, \frac{s}{k})$$

so 25 kg and 100 kg are equally far from 50 kg: both have $\text{far} = 2$. The unit with the smallest $\text{far}$ wins. Several units **tie** when their $\text{far}$ is at most $1 + 10^{-9}$ times the smallest one; then take the smallest unit number.

**Write `weights_in_kg(weight, unit, item, factor, usual)`.** `weight`, `factor` and `usual` are 1-D float arrays, `unit` and `item` are 1-D `int64` arrays. Return two arrays, one place for each entry: the weights in kilograms, and the unit that was used. Do not change the inputs.
