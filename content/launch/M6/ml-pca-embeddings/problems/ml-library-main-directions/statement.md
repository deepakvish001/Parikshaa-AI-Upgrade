A town library counts how many books each reader borrowed from each shelf in a year. `loans` has one row for each of $n$ readers and one column for each of $d$ shelves. With many shelves nobody can look at the table, so the librarian wants the few **directions** along which readers differ most.

A direction is a list $w$ of $d$ numbers with length 1. Let $c_i$ be row $i$ after the average row is taken away. The variance along $w$ is

$$\text{var}(w) = \frac{1}{n - 1} \sum_{i=1}^{n} (c_i \cdot w)^2$$

The first direction has the largest variance of all. The second has the largest variance among the directions at a right angle to the first, and so on.

If $w$ is such a direction then $-w$ is too. **Sign rule:** in each direction, the entry with the largest absolute value must be positive. Absolute values less than `1e-9` apart count as equal, and among equal ones the **first** entry decides.

**Write `main_directions(loans, k)`.** `loans` is a 2-D array of whole numbers (dtype `int64`). Return two arrays: the variances along the first `k` directions, largest first, shape $(k,)$; and the directions as **rows**, shape $(k, d)$.

In every test the first `k` variances are clearly apart from each other and from the next one (by at least 1 percent of the largest), so only the sign needs a rule.

The program around your function reads the cases and prints the results.
