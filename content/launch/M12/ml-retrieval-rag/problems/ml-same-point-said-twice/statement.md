A college library has a question helper. It may read only `k` notes before it answers. Students keep uploading copies of the same handout, so the helper often reads one point `k` times and misses the rest.

The **likeness** of two vectors is the cosine of the angle between them. If one of them is all zeros, the likeness is 0.

The helper takes notes one at a time. Each time it gives every note not yet taken a value:

$$\text{value}(i) = \text{lam} \cdot \text{like}(q, i) - (1 - \text{lam}) \cdot \text{echo}(i)$$

Here $q$ is the question. $\text{echo}(i)$ is the largest likeness between note $i$ and any note already taken. It is never below 0: a note that points the other way gets no bonus. Before the first note is taken, every echo is 0.

The note with the largest value is taken. Values within `1e-9` of the largest count as equal to it, and among those the **smallest id** is taken.

**Write `pick_notes(query, notes, k, lam)`.** `query` has shape `(d,)` and `notes` has shape `(n, d)`; ids are row numbers from 0. Return two lists of length `k`: the ids in the order they were taken, and the value each one had when it was taken. Do not change the inputs.

The program around your function reads the cases and prints the results.
