Two teams tune the same chat model. Words that came fewer than `cut` times in the old chats are thrown out of the word list, and each of them is read as one token `<unk>`. Team A raises `cut` and its perplexity falls and falls. Is the model really better, or does it only stop trying? You compute the usual number and a fair one side by side.

The whole language has `W` words, ids `0` to `W - 1`; many of them never came in the old chats. Let $c_w$ be how often word $w$ came in `train`, which has $N$ words. For one `cut`:

- a word is **kept** if $c_w \ge \text{cut}$; $K$ is the number of kept words;
- every other word is **outside** the list: there are $W - K$ of them, also those with $c_w = 0$;
- $c_{unk}$ is the number of words of `train`, with repeats, that are outside.

The model looks at one word at a time and adds 1 to each count. It knows $K + 1$ tokens:

$$p(w) = \frac{c_w + 1}{N + K + 1} \qquad p(unk) = \frac{c_{unk} + 1}{N + K + 1}$$

Each score is $\exp\left(-\frac{1}{M} \sum_{i=1}^{M} \ln p_i\right)$ over the $M$ words of `test`:

- **plain:** $p_i$ is $p(w)$ for a kept word and $p(unk)$ for an outside word;
- **fair:** the model must name the word. $p_i$ is $p(w)$ for a kept word and $\frac{p(unk)}{W - K}$ for an outside word, as `<unk>` is shared equally among all words outside.

**Write `unknown_scores(train, test, W, cuts)`.** `train`, `test` and `cuts` are 1-D int arrays. Return two 1-D float arrays with the plain and the fair score for every value of `cuts`, in the given order.

The program around your function reads the cases and prints the results.
