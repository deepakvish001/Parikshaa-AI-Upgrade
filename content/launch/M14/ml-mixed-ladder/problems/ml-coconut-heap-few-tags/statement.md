A heap holds two kinds of coconuts, kind 0 and kind 1. The seller weighed all `n` of them, but only a few wear a tag that says the kind. The untagged ones should help too.

We believe this about the heap: a coconut is of kind 1 with chance $q$ (the **share**) and of kind 0 with chance $1 - q$. Inside kind $c$ the weights follow a bell curve with mean $m_c$ and variance $v_c$:

$$f_c(x) = \frac{1}{\sqrt{2 \pi v_c}} \exp\left(-\frac{(x - m_c)^2}{2 v_c}\right)$$

**Start.** Fit the five numbers $q, m_0, v_0, m_1, v_1$ on the tagged coconuts only: $q$ is the part of them that is of kind 1, and $m_c$, $v_c$ are the mean and the variance of the tagged ones of kind $c$ (divide by their count).

**One round** has two halves, and `rounds` of them are done:

1. With the present five numbers, find for every untagged coconut the chance that it is of kind 1, given its weight. A tagged coconut is surely of its own kind.
2. Fit all five numbers again on **all** `n` coconuts, where each coconut counts in each kind only as much as its chance of being that kind. The variance uses the **new** mean.

A variance below `floor` is replaced by `floor`, in the start and in every round.

**Write `fit_two_kinds(weight, tag, rounds, floor)`.** `tag` holds 0, 1, or -1 for no tag. Return $q, m_0, v_0, m_1, v_1$ and the **score**: the natural log of how likely the whole heap is under the final five numbers. A tagged coconut of kind $c$ gives its chance of being kind $c$ times $f_c(x)$; an untagged one gives the sum of that over both kinds; the score adds the logs over all coconuts.

Weights may lie very far from both bells. Do not change the inputs. The program around your function reads the cases and prints the results.
