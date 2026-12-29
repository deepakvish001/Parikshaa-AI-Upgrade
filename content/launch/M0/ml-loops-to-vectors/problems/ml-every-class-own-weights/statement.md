Turn each child's paper marks into one final score, using that child's own class plan.

There are `b` classes with `n` children each, and every child writes the same `d` papers. Each class has a two-step plan, 1 then 2:

1. a table `weights`: a row per paper, a column for each of `k` skills. A child's skill score is each paper's marks times that paper's weight for the skill, all added.
2. a list `value`: how much each skill counts. The final score is each skill score times its value, all added.

For child $i$ of class $c$, with paper $p$ and skill $s$:

$$\text{final}_{c,i} = \sum_{s} \text{value}_{c,s} \cdot \left( \sum_{p} \text{marks}_{c,i,p} \cdot \text{weights}_{c,p,s} \right)$$

Several tables of one shape stacked in one array are a **batch**; here the first axis of every array is the class.

**Write `final_scores(marks, weights, value)`.** The shapes are `(b, n, d)`, `(b, d, k)` and `(b, k)`.

**Return an array of shape `(b, n)`.** A class uses only its **own** weights and values.

Take care when `n` equals `d`: mixing up children and papers then gives no error, only wrong scores. The largest tests are too big for a Python loop over every child, paper and skill.
