A network draws a crowd of objects as masks, and it often draws one object several times. Below is a method section written for this problem. **Build it**: every score is lowered at most once, and all scores are lowered together. Comparing the masks pixel by pixel in plain loops is far too slow for the largest inputs.

### Setup

A picture has $P$ pixels, laid out in one row. The network gives $n$ candidates, numbered from 0. Candidate $r$ has a class, a confidence $p_r$, and a map with one digit from 0 to 9 for every pixel. Its **mask** is the set of pixels whose digit is at least `cut`.

### Method

**Score.** Let $m_r$ be the number of pixels in the mask of candidate $r$ and $D_r$ the sum of the digits on those pixels only. The score is

$$s_r = p_r \cdot \frac{D_r}{9 \cdot m_r}$$

A candidate with an empty mask gets the score 0 and leaves here.

**Order.** Sort the others by score, highest first; with equal scores the smaller candidate number comes first. From now on $i$ and $j$ are places in this order. "Before $j$" always means: an earlier place **and the same class**. Other classes never meet.

**Overlap.** $o_{ij}$ is the number of pixels in both masks divided by the number of pixels in at least one of them.

**Largest overlap.** $c_j$ is the largest $o_{ij}$ over all $i$ before $j$. If there is none, $c_j = 0$.

**Decay.** A kernel $f$ turns an overlap into a factor. It is $f(o) = 1 - o$ for `linear` and $f(o) = \exp(-o^2 / \sigma)$ for `gauss`. The decay of $j$ is the smallest vote over all $i$ before $j$:

$$d_j = \min_i \frac{f(o_{ij})}{f(c_i)}$$

The divisor belongs to the earlier mask: a mask that is itself doubtful has a weaker vote. A mask $i$ with $c_i = 1$ is an exact copy of an earlier mask and has no vote, with either kernel. If nobody votes, $d_j = 1$. All decays use the overlaps above; no decay changes the order, an overlap or another decay.

### What is reported

The new score is $s_j \cdot d_j$. Drop the candidates whose new score is below `floor`. Sort the rest by new score, highest first; with equal new scores the smaller candidate number comes first. Report the first `keep` of them.

**Write three functions:**

- `mask_scores(digits, p, cut)`: `digits` has shape `(n, P)` and `p` has shape `(n,)`. Return the masks as a Boolean array of shape `(n, P)` and the scores of shape `(n,)`, 0 for an empty mask.
- `overlap_table(masks)`: `masks` has shape `(m, P)` and no empty row. Return the overlaps of all pairs, shape `(m, m)`.
- `decay(o, classes, kernel, sigma)`: the masks are already in the order above. `o` has shape `(m, m)`, `classes` has shape `(m,)`, and `m` can be 0. Return the arrays $c$ and $d$, each of shape `(m,)`.

Do not change the inputs. The program around your functions reads the cases, sorts, and prints the report.
