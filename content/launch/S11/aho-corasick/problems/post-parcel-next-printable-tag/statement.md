A tag has exactly `n` letters, from the first `k` lowercase letters. There are `m` **unlucky words**, and a tag is *allowed* if no unlucky word appears inside it as an unbroken piece.

The last tag used was `tag` (it need not be allowed).

**Find the smallest allowed tag of length `n` that comes strictly after `tag` in dictionary order.** If there is none, the answer is `NONE`.

Write the function `nextTag(tag, k, words)` (in Python and C: `next_tag`) that returns the new tag, or `NONE`.
