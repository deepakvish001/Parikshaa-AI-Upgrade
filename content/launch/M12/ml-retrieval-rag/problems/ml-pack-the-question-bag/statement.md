From `n` pieces of books, choose which go into a language model's prompt under a token budget, and in what order.

**Write `pack_bag(first, question, words, count, book, m, budget, tag, cap)`.** `question` has shape `(a, d)`. `words` has shape `(n, L, d)`: piece `i` has `count[i]` real words (vectors) in its first rows; later rows are leftovers that mean nothing. `first`, `count`, `book` have length `n`.

1. **Short list.** Keep the `m` pieces with the largest quick score `first`. Equal scores: smaller id is ahead.
2. **Second look.** For each question word, take the largest dot product with any **real** word of the piece, and sum:

   $$\text{score}(p) = \sum_{w \in \text{question}} \max_{v \in p} \; w \cdot v$$

3. **Packing.** Go through the short list from the largest new score down. Equal scores: the piece ahead in the short list goes first. A piece costs its number of real words plus `tag` tokens. Take it if the total stays at most `budget` and fewer than `cap` pieces of its book are taken. If not, skip it and try the next.
4. **Prompt order.** The first piece taken stands first, the second stands last, the third stands second, the fourth second from the end, and so on towards the middle.

**Return the tokens used and the list of ids in prompt order.** Do not change the inputs.
