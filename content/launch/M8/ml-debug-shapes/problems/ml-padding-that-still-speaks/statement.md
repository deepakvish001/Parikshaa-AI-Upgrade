**Find the bug** in an attention function that must ignore **padding** (filler words that make all texts of a batch the same length `T`).

`scores` has shape `(B, T, T)`: `scores[b, i, j]` says how much word `i` of text `b` wants to look at word `j`. `real` has shape `(B, T)`, 1 for a real word and 0 for padding; real words come first and there is at least one. `values` has shape `(B, T, D)`.

**`attend` should** work like this. For every text $b$ and **every** place $i$, padding places too, the weights are a softmax over the real words only:

$$w_{b,i,j} = \frac{\exp(s_{b,i,j})}{\sum_{k\ \text{real}} \exp(s_{b,i,k})}$$

for a real $j$, and exactly 0 for a padding $j$. Here $s$ is `scores`. The answer has shape `(B, T, D)` and at $(b, i)$ holds $\sum_j w_{b,i,j}\, v_{b,j}$, where $v_{b,j}$ are the `D` numbers of word $j$ in `values`.

**What is seen.** A text sent alone comes out right. In a batch with a longer one it comes out different. Writing 500 into the values of the padding words, which should change nothing, made the numbers of the real words jump.

**Find what is wrong and repair `attend(scores, real, values)`.** Do not change the inputs. The rest of the program is right.
