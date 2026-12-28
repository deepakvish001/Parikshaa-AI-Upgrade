A chat app learns word vectors. From its chats come true pairs: a **centre** word and a word seen **near** it. For each true pair we also draw `k` **false** words. One training step should raise the score of the true pair and lower the scores of the false ones.

There are $V$ words, numbered from 0. Row $a_i$ of table `A` is word $i$ as a centre, row $c_i$ of table `C` is word $i$ as a neighbour. Both tables are $V \times d$.

**1. Draw.** Word $i$ was seen $m_i$ times. A word with $m_i = 0$ has weight 0, any other word has weight $m_i^{p}$. A word's share is its weight divided by the sum of all weights. For a given number $u$, add the shares in the order of the words; the word drawn is the **first one whose running sum is greater than** $u$.

**2. Drop.** A false word that is equal to the near word of its own pair is ignored: it adds nothing to the loss or to any gradient. Nothing is drawn in its place. A false word drawn twice counts twice.

**3. Loss.** With $\sigma(x) = 1 / (1 + e^{-x})$ and natural logs, the pair (centre $i$, near $j$) with kept false words $f$ costs

$$\ell = -\ln \sigma(a_i \cdot c_j) - \sum_{f} \ln \sigma(-a_i \cdot c_f)$$

The loss $L$ is the **mean** of $\ell$ over the $n$ pairs.

**4. Step.** Find the gradient of $L$ for both tables, all from the **old** tables. The same word can be in many pairs; its gradients add up. Then

$$A \leftarrow A - \eta \, \frac{\partial L}{\partial A} \qquad C \leftarrow C - \eta \, \frac{\partial L}{\partial C}$$

**Write `one_step(A, C, seen, p, centre, near, luck, rate)`.** `seen` holds the $V$ counts, `centre` and `near` hold $n$ word numbers, `luck` is an $n \times k$ array of the numbers $u$, and `rate` is $\eta$. Return the loss before the step, the new `A` and the new `C`. Do not change the inputs. Scores can be as large as 1000 in size, and the loss must still be right.
