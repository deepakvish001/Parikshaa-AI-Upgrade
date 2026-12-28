A school has `b` classes with `n` children each. Every child writes the same `d` papers. But every class teacher has an own marking plan with two steps.

**Step 1: papers to skills.** The class has a table `weights` with a row for each paper and a column for each of `k` skills (reading, logic, ...). A child's score in a skill is each paper's marks times that paper's weight for the skill, all added.

**Step 2: skills to one number.** The class also has a list `value`: how much each skill counts. The final score is each skill score times its value, all added.

For child $i$ of class $c$, with paper $p$ and skill $s$:

$$\text{final}_{c,i} = \sum_{s} \text{value}_{c,s} \cdot \left( \sum_{p} \text{marks}_{c,i,p} \cdot \text{weights}_{c,p,s} \right)$$

$\sum_{p}$ means "add over all papers". Several tables of one shape, stacked in one array, are called a **batch**; here the first axis of every array is the class.

**Write `final_scores(marks, weights, value)`.** The shapes are `(b, n, d)`, `(b, d, k)` and `(b, k)`. Return an array of shape `(b, n)`. A class uses only its **own** weights and values.

Take care when `n` equals `d`: a mix-up of children and papers then gives no error, only wrong scores. The largest tests are too big for a Python loop over every child, paper and skill.
