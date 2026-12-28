In a word game the computer has a score for every word and must choose the next one by luck, but never a silly one. It works in this order.

1. **Shortlist.** Keep the `k` words with the highest scores. Among equal scores the smaller id comes first.
2. **Chances.** Turn the scores of the shortlist, and only those, into chances that add up to 1:

$$q_i = \frac{\exp(s_i)}{\sum_{j \in \text{shortlist}} \exp(s_j)}$$

3. **Share cut.** Go through the shortlist from the highest chance down and add the chances up. Stop at the first word where the running total is **at least** `p`. That word is kept too; the words after it are dropped. When `p` is 1, the whole shortlist is kept.
4. **Draw.** Scale the chances of the kept words so that they add up to 1 again. For a given number $u$ with $0 \le u < 1$, add them up in the same order; the drawn word is the first one whose running total is **greater than** $u$.

**Write `draw_from_shortlist(scores, k, p, u)`.** `scores` is a 1-D float array, `u` a 1-D float array with one number for each draw. Every draw uses the same kept words. Return three things: how many words are kept, the array of drawn ids (ids start at 0), and the array of the final chances of those drawn words. Do not change the inputs.

The program around your function reads the cases and prints the results.
