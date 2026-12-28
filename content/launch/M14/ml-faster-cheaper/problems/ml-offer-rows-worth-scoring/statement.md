A parcel company's app shows every customer a few offers. An offer is a row of `items`, a customer is a row of `queries`, all whole numbers. The **score** of offer $x$ for customer $q$ is $q \cdot x = \sum_i q_i x_i$. The app must show the `k` offers with the largest scores.

Scoring every offer drains the battery, so the phone works like this, for each customer separately:

- It walks over the offers from the **longest** row to the shortest, where the length is $\|x\| = \sqrt{\sum_i x_i^2}$. Of equally long rows, the smaller row number comes first.
- It keeps the `k` best scores seen so far. Let $w$ be the smallest of these `k` scores.
- Before it scores the next row $x$, it checks: if it already holds `k` scores and $\|q\| \cdot \|x\| < w$, it **stops for good**. Otherwise it scores the row.

**Write `best_offers(items, queries, k)`.** `items` is an integer array of shape `(n, d)` and `queries` one of shape `(m, d)`. Return two arrays: `best` of shape `(m, k)`, the row numbers (from 0) of the `k` best offers for every customer, best first, and of equal scores the smaller row number first; and `looked` of length `m`, how many rows the phone scored for each customer.

`looked` must be exactly the number the walk above gives, but you need not walk row by row. When the check says "equal", the phone goes on. The check is about the exact numbers: rounded square roots can make two equal sides look different. Do not change the inputs.

The program around your function reads the cases and prints the results.
