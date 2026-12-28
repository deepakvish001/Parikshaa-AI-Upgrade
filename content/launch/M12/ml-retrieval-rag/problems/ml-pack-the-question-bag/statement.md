A college library's question helper has found `n` pieces of books by a quick search. It can carry only a small bag of tokens to the language model. It packs the bag in four steps.

1. **Short list.** Keep the `m` pieces with the largest quick score `first`. Equal scores: the smaller id is ahead.
2. **Second look.** Every word is a vector. For each word of the question, find the largest dot product with any **real** word of the piece. The sum over the question's words is the piece's new score:

   $$\text{score}(p) = \sum_{w \in \text{question}} \max_{v \in p} \; w \cdot v$$

3. **Packing.** Go through the short list from the largest new score down. Equal scores: the piece that was ahead in the short list goes first. A piece costs its number of real words plus `tag` tokens for the name of its book. Take it if the total cost stays at most `budget` and fewer than `cap` pieces of its book are in the bag. If not, leave it and look at the next one.
4. **Order in the prompt.** Models read the two ends of a prompt best. So the first piece taken stands first, the second stands last, the third stands second, the fourth stands second from the end, and so on towards the middle.

**Write `pack_bag(first, question, words, count, book, m, budget, tag, cap)`.** `question` has shape `(a, d)`. `words` has shape `(n, L, d)`: piece `i` has `count[i]` real words in its first rows, and the rows after them are leftovers from other pieces that mean nothing. `first`, `count` and `book` have length `n`. Return the tokens used and the list of ids in prompt order. Do not change the inputs.

The program around your function reads the cases and prints the results.
