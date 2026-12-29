Fit a two-class Gaussian model from a few tagged and many untagged coconut weights with EM.

**Write `fit_two_kinds(weight, tag, rounds, floor)`.** `tag` holds 0, 1, or -1 for no tag. A coconut is kind 1 with share $q$, else kind 0; kind $c$ weights are Gaussian with mean $m_c$, variance $v_c$:

$$f_c(x) = \frac{1}{\sqrt{2 \pi v_c}} \exp\left(-\frac{(x - m_c)^2}{2 v_c}\right)$$

**Start**, from tagged ones only: $q$ is the part of kind 1; $m_c$, $v_c$ the mean and variance of tagged kind $c$ (divide by their count).

**One round** (do `rounds` of them):

1. With present numbers find each untagged coconut's chance of kind 1. A tagged one is surely its own kind.
2. Refit all five on **all** `n`, each counting in each kind by its chance. Variance uses the **new** mean.

A variance below `floor` is replaced by `floor`, at start and every round.

**Return $q, m_0, v_0, m_1, v_1$ and the score**: the natural log of the likelihood of the whole heap under the final numbers. A tagged coconut of kind $c$ gives its chance of kind $c$ times $f_c(x)$; an untagged one the sum over both kinds; add the logs.

Weights may lie very far from both bells. Do not change the inputs.
