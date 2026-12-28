A sorting office trains a small model to finish letters: at every place it reads the words so far and must guess **the word that comes next**. After a few steps the loss is almost 0. Everybody is happy, until the model writes: it only repeats the last word it read, for ever.

The loss function in the starter is broken. The team also saw two smaller signs:

- a batch with many short letters shows a loss that has little to do with the real words in it;
- when some scores are near 1000, the loss prints as `nan`.

This is what the loss should be. `ids` holds `B` letters of `T` word numbers each. `logits[b, t]` holds the `V` raw scores that the model gives at place `t` of letter `b`, after it has read `ids[b, 0]` to `ids[b, t]`. The chance of word `v` there is the softmax of the scores:

$$p_{b,t}(v) = \frac{\exp(\text{logits}_{b,t,v})}{\sum_{u} \exp(\text{logits}_{b,t,u})}$$

A place **counts** if there is a next word in its row and that next word is not `pad`. The word number `pad` only fills up the end of a short letter. The loss is the mean of $-\log p$ (natural log), $p$ being the chance given to the true next word, over all places of the batch that count.

**Repair `next_word_loss(logits, ids, pad)`.** `logits` is a float array of shape `(B, T, V)`, `ids` a whole-number array of shape `(B, T)`. Return the loss and the number of places that count. If no place counts, return `0.0` and `0`. Do not change the inputs.

The program around your function reads the cases and prints the results.
