The parcel counter of a small post office prints a tag of exactly `n` letters on every telegraph parcel. Only the first `k` lowercase letters are used. The clerk has a list of `m` **unlucky words**, and a tag is *allowed* if no unlucky word appears inside it as an unbroken piece.

Tags are given in dictionary order. The last tag used was `tag` (someone may have written it by hand, so it need not be allowed).

**Find the smallest allowed tag of length `n` that comes strictly after `tag` in dictionary order.** If there is none, the answer is `NONE`.

Write the function `nextTag(tag, k, words)` (in Python and C: `next_tag`) that returns the new tag, or `NONE`.
