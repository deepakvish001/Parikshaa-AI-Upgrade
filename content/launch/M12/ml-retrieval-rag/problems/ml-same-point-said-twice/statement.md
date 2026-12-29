Pick `k` notes that match a question but do not repeat each other (maximal marginal relevance).

**Write `pick_notes(query, notes, k, lam)`.** `query` has shape `(d,)`, `notes` has shape `(n, d)`. Ids are row numbers from 0.

The **likeness** of two vectors is the cosine of the angle between them. If one is all zeros, it is 0.

Take notes one at a time. Each time, give every note not yet taken a value:

$$\text{value}(i) = \text{lam} \cdot \text{like}(q, i) - (1 - \text{lam}) \cdot \text{echo}(i)$$

Here $q$ is the question. $\text{echo}(i)$ is the largest likeness between note $i$ and any note already taken. It is never below 0: a note pointing the other way gets no bonus. Before the first pick, every echo is 0.

Take the note with the largest value. Values within `1e-9` of the largest count as equal to it; among those take the **smallest id**.

**Return two lists of length `k`**: the ids in the order taken, and each one's value when it was taken. Do not change the inputs.
