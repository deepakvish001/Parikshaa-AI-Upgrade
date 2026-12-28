A **student** model learns from a **teacher** without any labels. Both look at different cut-outs (views) of the same drone photo, and each gives `K` numbers for a view. The student should give the same answer as the teacher.

There is a cheap way to cheat: both always say "output 3", whatever the photo. This is called **collapse**. To stop it, a **centre** `c` of `K` numbers is taken away from the teacher's numbers. Usually `c` is only a running mean, which helps but promises nothing. Here you find the centre that makes the teacher **exactly fair**.

`teacher` has shape `(2, n, K)`: the views 0 and 1 of `n` photos. The teacher's shares for view `g` of photo `i` are a softmax over the `K` outputs with the temperature $T_t$:

$$p_{gik} = \frac{e^{(\text{teacher}_{gik} - c_k) / T_t}}{\sum_{m} e^{(\text{teacher}_{gim} - c_m) / T_t}}$$

**The fair centre** is the `c` for which every output gets the same on average over all `2n` rows, and whose own numbers have the mean 0:

$$\frac{1}{2n} \sum_{g, i} p_{gik} = \frac{1}{K} \text{ for every } k, \qquad \sum_{k} c_k = 0$$

There is always exactly one such centre.

**The loss.** `student` has shape `(V, n, K)` with `V ≥ 2` views of the same photos. Views 0 and 1 are the ones the teacher saw too, the others are small cut-outs only for the student. The student has the temperature $T_s$ and **no** centre: $r_{vik}$ is the softmax over `k` of $\text{student}_{vik} / T_s$. Every teacher view `g` is compared with every student view `v` **except the same one**:

$$L = \frac{1}{2 (V - 1)\, n} \sum_{g=0}^{1} \sum_{v \ne g} \sum_{i} \left( - \sum_{k} p_{gik} \log r_{vik} \right)$$

The log is the natural one.

**Write `fair_centre_loss(teacher, student, Tt, Ts)`.** Return the centre, shape `(K,)`, and the loss. The centre is compared number by number, so "nearly fair" is not enough. In the tests it is well determined: when all averages are within `0.000000000001` of `1/K`, the centre is right to better than `0.000001`. Photos may fall into groups that hardly share any outputs, and there may be fewer rows than outputs. Do not change the inputs.
