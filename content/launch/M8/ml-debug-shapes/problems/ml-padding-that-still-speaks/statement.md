A lab turns bus announcements into short summaries. Announcements have different lengths, so the short ones are filled up with **padding** words until all of a batch have the same length `T`.

**What `attend` is meant to do.** `scores` has shape `(B, T, T)`: `scores[b, i, j]` says how much word `i` of announcement `b` wants to look at word `j`. `real` has shape `(B, T)` and holds 1 for a real word and 0 for padding; the real words come first and there is at least one. `values` has shape `(B, T, D)`: `D` numbers for each word.

For every announcement $b$ and **every** place $i$, padding places too, the weights are a softmax over the real words only:

$$w_{b,i,j} = \frac{\exp(s_{b,i,j})}{\sum_{k\ \text{real}} \exp(s_{b,i,k})}$$

for a real $j$, and exactly 0 for a padding $j$. Here $s$ is `scores`. The answer has shape `(B, T, D)` and at place $(b, i)$ holds $\sum_j w_{b,i,j}\, v_{b,j}$, where $v_{b,j}$ are the `D` numbers of word $j$ in `values`.

**What is seen.** An announcement sent alone comes out right. The same announcement in a batch with a longer one comes out different. Someone wrote 500 into the values of the padding words, which should change nothing, and the numbers of the real words jumped.

The program runs. **Find what is wrong and repair `attend(scores, real, values)`.** Do not change the inputs. The rest of the program is right.
