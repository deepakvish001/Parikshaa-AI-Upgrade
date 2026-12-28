Now `m` listeners ask at the same time, and `n` speakers answer all of them. Every listener has a **query** (what she looks for), every speaker a **key** (what the talk is about) and a **value** (what a listener takes from it). The table of weights, one row a listener and one column a speaker, is called the **attention map**.

The rule for one listener `i`: her scores are the dot products of her query with every key, softmax turns **her** scores into weights, and the weights mix the values.

$$S_{ij} = \sum_{k=1}^{d} Q_{ik} \cdot K_{jk} \qquad W_{ij} = \frac{\exp(S_{ij})}{\sum_{r=1}^{n} \exp(S_{ir})} \qquad O_i = \sum_{j=1}^{n} W_{ij} \cdot V_j$$

A classmate wrote the program in the starter. It runs without any error and the shapes are right. But a check shows that one listener's weights add to 0.4 and another's to 1.9, when each should add to 1.

**Find the fault and repair `listen_all(Q, K, V)`.** `Q` has shape `(m, d)`, `K` has shape `(n, d)` and `V` has shape `(n, p)`, all float64. Return the map `W`, shape `(m, n)`, and the mixes `O`, shape `(m, p)`. The scores are not divided by anything. They can be large (past 1000), and the answer must still be right. Do not change the inputs.

The program around your function reads the cases and prints the results.
