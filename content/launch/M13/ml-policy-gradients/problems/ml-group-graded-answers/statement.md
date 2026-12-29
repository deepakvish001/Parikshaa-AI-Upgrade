Compute a GRPO loss: answers to the same question are each other's baseline, and a KL term ties the model to a reference.

**Write `group_lesson(H, token, answer, group, reward, W, W_old, W_ref, clip, beta)`.** `K` tokens of `N` answers. Token `k` belongs to answer `answer[k]` (an answer's tokens may be anywhere; each answer has at least one), has input numbers `H[k]` ($h_k$) and was `token[k]`. `W` (now), `W_old` and `W_ref` are `(d, V)`:

$$\pi_k = \text{softmax}(h_k^\top W) \qquad \pi^{old}_k = \text{softmax}(h_k^\top W_{old}) \qquad \pi^{ref}_k = \text{softmax}(h_k^\top W_{ref})$$

**Advantage.** Answer `i` belongs to question `group[i]`, mark `reward[i]` ($R_i$). With mean $m$ and standard deviation $s$ (divide by the number of answers) of its question's marks, $A_i = (R_i - m) / s$. If all marks of a question are **equal**, its advantages are 0. Add nothing to $s$.

**Token loss** for answer $i$, $r_k$ the ratio of the token's chance now to then:

$$\ell_k = -\min(r_k \cdot A_i,\ \text{clip}(r_k) \cdot A_i) + \beta \sum_{v} \pi_k(v) \cdot \log \frac{\pi_k(v)}{\pi^{ref}_k(v)}$$

$\text{clip}(r)$ pushes $r$ into $1 - c$ to $1 + c$; $c$ is `clip`, $\beta$ is `beta`. When both parts of `min` are equal, take the first's slope.

**Loss** $L$: mean of $\ell_k$ over each answer's tokens, then mean over all `N` answers.

**Return $L$ and its full gradient by `W`, `(d, V)`.** Advantages, `W_old`, `W_ref` are fixed. Do not change the inputs. Scores $h^\top W$ reach 2000, but no $r_k$ is above 1000.
