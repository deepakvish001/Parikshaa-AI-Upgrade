A bead laboratory keeps one long strand of `n` beads, a string `s` of lowercase letters. For every length `L` from 1 to `n` it has a drawer. Drawer `L` holds one card for each different pattern of exactly `L` consecutive beads that occurs on the strand. A pattern that occurs many times still has only one card. The cards of a drawer stand in alphabetical order.

You get `q` requests `(L, k)`. **For each request, take the `k`-th card of drawer `L` and find the first bead of the leftmost place where its pattern occurs.** Beads and cards are numbered from 1. If drawer `L` has fewer than `k` cards, the answer is `-1`.

Write the function `findCards(s, lengths, ks)` (in Python and C: `find_cards`) that returns the answers in the order of the requests.
