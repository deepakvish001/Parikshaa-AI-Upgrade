A small model does homework sums. For each question it writes several answers, and a teacher marks them. The model has no coach who guesses values: the **answers to the same question** are the yardstick for each other. At the same time a leash ties the model to a **reference** model, so that it does not forget how to write.

The input holds `K` tokens of `N` answers. Token `k` belongs to answer `answer[k]`; the tokens of one answer may stand anywhere, and every answer has at least one. The model saw the numbers `H[k]`, called $h_k$, and wrote token `token[k]`. Three last layers of shape `(d, V)` are given: `W` (now), `W_old` (when the answers were written) and `W_ref` (the reference). They give the chances of all `V` tokens:

$$\pi_k = \text{softmax}(h_k^\top W) \qquad \pi^{old}_k = \text{softmax}(h_k^\top W_{old}) \qquad \pi^{ref}_k = \text{softmax}(h_k^\top W_{ref})$$

**Advantage.** Answer `i` belongs to question `group[i]` and has the mark `reward[i]`, called $R_i$. With the mean $m$ and the standard deviation $s$ (divide by the number of answers) of the marks of its question, $A_i = (R_i - m) / s$. When all marks of a question are **equal**, its advantages are 0. Nothing is added to $s$.

**Loss of a token** of answer $i$, with the ratio $r_k$ of the chance of its token now to the chance then:

$$\ell_k = -\min(r_k \cdot A_i,\ \text{clip}(r_k) \cdot A_i) + \beta \sum_{v} \pi_k(v) \cdot \log \frac{\pi_k(v)}{\pi^{ref}_k(v)}$$

Here $\text{clip}(r)$ pushes $r$ into the range from $1 - c$ to $1 + c$, $c$ is `clip` and $\beta$ is `beta`. When both parts of the `min` are equal, take the slope of the first one.

**The whole loss** $L$: take the mean of $\ell_k$ over the tokens of each answer, then the mean over all `N` answers.

**Write `group_lesson(H, token, answer, group, reward, W, W_old, W_ref, clip, beta)`.** Return $L$ and its **full** gradient with respect to `W`, with the shape `(d, V)`. The advantages, `W_old` and `W_ref` are fixed numbers. Do not change the inputs. The scores $h^\top W$ can be as large as 2000, but no ratio $r_k$ is above 1000.

The program around your function reads the cases and prints the results.
