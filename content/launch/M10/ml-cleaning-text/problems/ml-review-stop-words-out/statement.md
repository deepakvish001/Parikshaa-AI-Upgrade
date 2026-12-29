Remove stop words (such as `hai`, `ka`, `aur`) from a review, except words on a keep list (so `nahi` survives in `accha nahi hai`).

**Write `drop_stop_words(words, stop, keep)`.** All are lists of strings. A word is dropped when it is in `stop` **and not** in `keep`. Comparing ignores letter case, but a kept word is returned exactly as written.

Return the kept words, in their old order, and the **share** that stays:

$$\text{share} = \frac{\text{words that stay}}{\text{words in the review}}$$

A repeated word counts each time. For an empty review the share is `0.0`. Leave the inputs unchanged.
