**For each request `(L, k)`, find the first bead of the leftmost place of the `k`-th pattern of length `L`, or `-1`.** A strand of `n` beads is a string `s` of lowercase letters.

For every length `L` from 1 to `n`, drawer `L` holds one card per different pattern of exactly `L` consecutive beads that occurs, in alphabetical order. A pattern occurring many times has one card.

Beads and cards are numbered from 1. If drawer `L` has fewer than `k` cards, answer `-1`. There are `q` requests.

Write `findCards(s, lengths, ks)` (in Python and C: `find_cards`) that returns the answers in order.
