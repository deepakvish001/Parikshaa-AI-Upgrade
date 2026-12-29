Compute one word error rate and one character error rate for a whole set of announcements, from the true sentences (**reference**) and the sentences a phone wrote (**heard**).

The **edit distance** between two lists is the smallest number of steps that turns one into the other. A step adds one item, removes one item, or changes one item into another; each costs 1. Let $W_i$ be the edit distance between the **words** of reference $i$ and of heard sentence $i$, and $N_i$ the number of words in reference $i$. Then

$$\text{WER} = \frac{\sum_i W_i}{\sum_i N_i}$$

So all errors are added first and divided once by all reference words. It is **not** the mean of the rates of the single sentences.

The character error rate, **CER**, is the same with the **characters** of each sentence in place of its words. The single space between two words is a character too.

A sentence may be empty: it has 0 words and 0 characters. If the total length below the line is 0, the rate is `0.0` when there are no errors and `1.0` when there are any.

**Write `error_rates(refs, heard)`.** Both are lists of strings of the same length; words are joined by single spaces and an empty sentence is `""`. Return the WER and the CER.
