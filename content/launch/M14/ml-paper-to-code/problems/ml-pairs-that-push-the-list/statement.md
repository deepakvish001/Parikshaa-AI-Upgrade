A search team wants better lists, but the quality of a list only changes when two rows swap places, so it has no useful slope. The section below, written for this problem, makes a slope anyway. Build it from the text.

### Setup

The data holds $Q$ queries. Each has its own list of rows, and row $i$ has a grade $l_i$ (0 to 4, higher is better) and a score $s_i$. Queries never mix: ranks, sums over pairs and quality all stay inside one query.

### Method

**Ranks.** Sort the rows of a query by falling score; with equal scores the row that comes **first in the input** ranks first. Ranks $r_i$ start at 1. A row has the gain $G_i = 2^{l_i} - 1$ and the discount

$$D_i = \frac{1}{\log_2(1 + r_i)}$$

but $D_i = 0$ when $r_i > k$: only the top $k$ places count.

**Quality.** $\text{DCG} = \sum_i G_i \cdot D_i$, and $Z$ is the largest DCG that any order of these rows can reach, with the same $k$. The quality is $\text{NDCG} = \text{DCG} / Z$. If $Z = 0$, the NDCG is 1 and every push and bend below is 0.

**Pairs.** Take every pair with $l_i > l_j$; pairs of equal grade are skipped. If the two rows swapped places now, the NDCG would change by

$$\Delta_{ij} = \frac{|G_i - G_j| \cdot |D_i - D_j|}{Z}$$

With a steepness $\sigma$, let

$$p_{ij} = \frac{1}{1 + e^{\sigma (s_i - s_j)}}$$

which is near 1 when the better row $i$ lies far below. The pair pushes row $i$ up and row $j$ down by the same amount, and adds the same bend to both:

$$\lambda_{ij} = \sigma \cdot p_{ij} \cdot \Delta_{ij}, \qquad w_{ij} = \sigma^2 \cdot p_{ij} \cdot (1 - p_{ij}) \cdot \Delta_{ij}$$

The push $g_i$ of a row is the sum of $\lambda$ over its pairs, plus where it is the better row and minus where it is the worse one. Its bend $h_i$ is the sum of $w$ over all its pairs.

**Trees.** In each round a tree has put every row, of whatever query, into one of $M$ leaves. A leaf gets the value

$$\text{value} = \frac{\sum g_i}{\sum h_i + \text{reg}}$$

over its rows, and each row's score grows by $\text{rate}$ times the value of its leaf. An empty leaf has the value 0. The next round starts again from ranks, with the new scores.

### What is reported

The pushes and bends of round 1; the values of the leaves in every round; the mean NDCG over the queries before round 1 and after each round.

**Write three functions.** `quality(scores, labels, k)` works on one query and returns $D$ (in input order), $Z$ and the NDCG. `pushes(scores, labels, k, sigma)` works on one query and returns $g$, $h$ and the NDCG. `boost(scores, labels, sizes, leaves, M, k, sigma, rate, reg)` gets all rows, query after query, with the number of rows of each query in `sizes`; `leaves` has one row per round and holds leaf numbers from 0. It returns $g$ and $h$ of round 1, the values with shape `(rounds, M)` and the `rounds + 1` mean NDCGs. Do not change the inputs.
