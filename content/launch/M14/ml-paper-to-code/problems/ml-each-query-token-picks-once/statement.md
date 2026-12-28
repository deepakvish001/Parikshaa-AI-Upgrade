Below is a method section written for this problem. **Build the search engine from it.** The plain loop over all tokens is far too slow for the largest inputs.

### Setup

Most search engines press a whole text into one vector. This one keeps a vector for **every token** and lets the query and the document meet only at the end.

A token is a whole number from 0 to $V - 1$. Token 0 is the special token `[MASK]`; it never stands in a given text. Some tokens are punctuation marks; their numbers are given.

### Method

**Encoder.** A small encoder stands in for the language model. There is a token table $E$ with $V$ rows and a place table $P$ with $M$ rows, both with $d$ columns. Token $w$ at place $p$ of its text, counted from 0, gets the vector

$$x = \frac{E_w + P_p}{\|E_w + P_p\|}$$

where $\|\cdot\|$ is the usual length, the root of the sum of squares. So every vector has length 1, and the same token has different vectors at different places.

**Query.** Every query is given exactly $N_q$ tokens. A longer one is cut after its first $N_q$ tokens. A shorter one is filled up at the end with `[MASK]` tokens. All $N_q$ tokens go through the encoder and **all** of them take part in the score, the `[MASK]` tokens and punctuation too.

**Document.** The whole document goes through the encoder. After that the vectors of its punctuation tokens are thrown away. The other vectors are stored.

**Score.** Each query vector $q_i$ looks for its best partner among the stored vectors of document $D$, and the best values are added up:

$$S(D) = \sum_{i=1}^{N_q} \max_{x \in D} \ q_i \cdot x$$

**Search.** Return the $k$ documents with the highest score, best first. With equal scores the smaller document number comes first. A document with no stored vector is never returned, so there can be fewer than $k$ results.

### What is reported

The number of stored vectors, and for every query the found documents with their scores.

**Write three functions:**

- `encode(tokens, E, P)`: for one text, a 1-D array of tokens, return its unit vectors, shape `(len(tokens), d)`.
- `build_index(docs, E, P, punct)`: `docs` is a list of 1-D arrays, `punct` a 1-D array. Return `vectors`, all stored vectors one document after another, shape `(S, d)`, and `owner`, shape `(S,)`, the document number of each row.
- `search(vectors, owner, query, E, P, nq, k)`: `query` is one query as given. Return the array of document numbers and the array of their scores.

Do not change the inputs. The program around your functions reads the cases and prints the results.
