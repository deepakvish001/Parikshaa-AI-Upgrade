A cloth shop reads its reviews by computer. Words like `hai`, `ka` and `aur` are in every review and say nothing about the cloth. Such words are called **stop words**, and they are taken out.

But the ready-made list also holds `nahi`. Without it `accha nahi hai` becomes `accha`, the opposite! So the shop keeps a second list of words that must never be taken out.

**Write `drop_stop_words(words, stop, keep)`.** All three are lists of strings. A word of the review is dropped when it is in `stop` **and not** in `keep`. Capital and small letters count as the same when you compare, but a word that stays is returned exactly as it was written.

Return two things: the list of the words that stay, in their old order, and the **share** that stays:

$$\text{share} = \frac{\text{words that stay}}{\text{words in the review}}$$

A word that comes twice counts twice. For a review with no words the share is `0.0`. Do not change the inputs.

The program around your function reads the cases and prints the results.
