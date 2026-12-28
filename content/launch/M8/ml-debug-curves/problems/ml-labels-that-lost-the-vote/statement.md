Volunteers named the street sign in each of `n` photos. Some names are wrong. A model that never trained on a photo gives it a chance for each of `K` classes, and a tool lists the photos whose label looks wrong.

**What `find_suspects(P, y)` is meant to do.** `P` has shape `(n, K)`: whole numbers in thousandths, each row sums to 1000. `y[i]` is the **given label** of photo $i$. Photos and classes are counted from 0.

**1.** Class $c$ has a line $t_c$: the mean of $P_{i,c}$ over the $n_c$ photos whose given label is $c$.

$$t_c = \frac{1}{n_c} \sum_{i:\ y_i = c} P_{i,c}$$

**2.** A class that is the given label of no photo has no line and is never suggested.

**3.** For photo $i$, class $c$ is a **rival** when it has a line, $P_{i,c} \ge t_c$ and $P_{i,c} > P_{i,y_i}$.

**4.** A photo with at least one rival is a **suspect**. Its suggestion is the rival with the largest chance; on a tie, the smaller class. Its gap is that chance minus $P_{i,y_i}$.

**5.** Return one row `(photo, suggestion, gap)` for each suspect, largest gap first; on equal gaps, the smaller photo first.

**What is seen.** The list is far too short. Photos that a person calls wrong at once are missing, most of all when the right class is one the model is never very sure about. And now and then the tool suggests a class that nobody has ever used as a label. One colleague made a repair and the missing photos came back, but the strange suggestions stayed.

The program runs. **Find everything that is wrong and repair `find_suspects`.** Do not change the inputs. The rest of the program is right.
