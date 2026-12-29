Find the centre that makes the teacher's outputs exactly balanced, then compute the self-distillation loss.

A **student** learns from a **teacher** without labels; both give `K` numbers per view. To stop **collapse** (always the same answer, such as "output 3"), a centre `c` is subtracted from the teacher's numbers.

`teacher` is `(2, n, K)`, views 0 and 1 of `n` photos, with temperature $T_t$:

$$p_{gik} = \frac{e^{(\text{teacher}_{gik} - c_k) / T_t}}{\sum_{m} e^{(\text{teacher}_{gim} - c_m) / T_t}}$$

**The fair centre** is the one `c` with

$$\frac{1}{2n} \sum_{g, i} p_{gik} = \frac{1}{K} \text{ for every } k, \qquad \sum_{k} c_k = 0$$

There is always exactly one.

**Loss.** `student` is `(V, n, K)`, `V ≥ 2` views; views 0 and 1 are the teacher's too. With temperature $T_s$ and **no** centre, $r_{vik}$ is the softmax over `k` of $\text{student}_{vik} / T_s$. Each teacher view `g` is compared with every student view `v` **except the same one**:

$$L = \frac{1}{2 (V - 1)\, n} \sum_{g=0}^{1} \sum_{v \ne g} \sum_{i} \left( - \sum_{k} p_{gik} \log r_{vik} \right)$$

Natural log.

**Write `fair_centre_loss(teacher, student, Tt, Ts)`.** Return the centre `(K,)` and the loss. The centre is compared number by number, so "nearly fair" is not enough: when all averages are within `0.000000000001` of `1/K`, it is right to better than `0.000001`. Photos may form groups sharing hardly any outputs, and rows may be fewer than outputs. Do not change the inputs.
