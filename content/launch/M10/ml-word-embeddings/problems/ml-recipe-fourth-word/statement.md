Answer "`a` is to `b` as `c` is to what?" with word vectors: take the step from the first word to the second again from the third, and find the word in that direction.

Row $i$ of `E` is the vector $e_i$ of word $i$. First every vector is brought to length 1:

$$z_i = \frac{e_i}{\|e_i\|}$$

Here $\|e_i\|$ is the length of $e_i$. A row of only zeros stays a zero vector.

A question has three word ids $a$, $b$, $c$: "$a$ is to $b$ as $c$ is to what?" The target is

$$g = z_b - z_a + z_c$$

The score of a word $i$ is the cosine between $z_i$ and $g$, that is $\frac{z_i \cdot g}{\|z_i\| \, \|g\|}$. The score is 0 if $z_i$ is a zero vector, or if the length of $g$ is below `0.000000001`.

The answer is the word with the highest score, but **never one of the three given words**. Scores that are at most `0.000000001` below the highest count as equal to it. Among equal scores the smallest id wins. The three ids of a question may repeat.

**Write `fourth_words(E, questions)`.** `E` has shape `(V, d)` and `questions` shape `(m, 3)`, one row $a$, $b$, $c$ for each question. Return two arrays of shape `(m,)`: the answer ids and their scores. Do not change the inputs.

The app's example: "atta is to roti as rice is to what?"
