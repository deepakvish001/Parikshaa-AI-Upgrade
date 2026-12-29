Score how well a clustering of $n$ shoppers matches their true types, three ways.

Let $c_{ij}$ be the number in made group $i$ with true type $j$, $a_i$ the size of made group $i$ and $b_j$ the number of type $j$.

**Rand index.** Over every pair of shoppers, the share on which both groupings agree (both keep them together, or both apart). With one shopper the answer is 1.

**Purity.** Each made group is named after its most common true type:

$$\text{purity} = \frac{1}{n} \sum_i \max_j c_{ij}$$

**NMI**, natural logs; cells with $c_{ij} = 0$ add nothing:

$$I = \sum_{i,j} \frac{c_{ij}}{n} \log \frac{n \cdot c_{ij}}{a_i \cdot b_j}$$

$$H_a = -\sum_i \frac{a_i}{n} \log \frac{a_i}{n}, \quad H_b = -\sum_j \frac{b_j}{n} \log \frac{b_j}{n}$$

$$\text{NMI} = \frac{2 \cdot I}{H_a + H_b}$$

If $H_a + H_b = 0$ (both hold everyone in one group), NMI is 1.

**Write `compare_groups(made, true)`.** Both are 1-D integer arrays of length `n`. A label is only a name: any whole number, also negative. **Return the Rand index, the purity and the NMI**, in this order. Do not change the inputs.
