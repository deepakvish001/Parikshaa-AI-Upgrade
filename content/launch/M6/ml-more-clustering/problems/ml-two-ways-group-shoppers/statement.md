A program put the $n$ shoppers of a mall into groups. The mall also knows each shopper's true type. We want three scores that say how well the two groupings match.

Let $c_{ij}$ be the number of shoppers in made group $i$ with true type $j$. Let $a_i$ be the size of made group $i$ and $b_j$ the number of shoppers of type $j$.

**Rand index.** Look at every pair of shoppers. The two groupings agree on a pair when both keep the two together, or both keep them apart. The Rand index is the share of pairs they agree on. With one shopper there is no pair: the answer is 1.

**Purity.** Each made group is named after its most common true type. Purity is the share of shoppers whose type is the name of their group:

$$\text{purity} = \frac{1}{n} \sum_i \max_j c_{ij}$$

**NMI**, with natural logs. Cells with $c_{ij} = 0$ add nothing.

$$I = \sum_{i,j} \frac{c_{ij}}{n} \log \frac{n \cdot c_{ij}}{a_i \cdot b_j}$$

$$H_a = -\sum_i \frac{a_i}{n} \log \frac{a_i}{n}, \quad H_b = -\sum_j \frac{b_j}{n} \log \frac{b_j}{n}$$

$$\text{NMI} = \frac{2 \cdot I}{H_a + H_b}$$

If $H_a + H_b = 0$, both groupings hold everyone in one group, and NMI is 1.

**Write `compare_groups(made, true)`.** Both are 1-D integer arrays of length `n`. A label is only a name: it can be any whole number, also a negative one. Return the Rand index, the purity and the NMI, in this order. Do not change the inputs.

The program around your function reads the cases and prints the results.
