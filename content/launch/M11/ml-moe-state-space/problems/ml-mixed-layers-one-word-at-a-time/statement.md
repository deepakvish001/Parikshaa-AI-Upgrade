A tutor's helper model has a stack of layers of two kinds. While a student types, it gets **one word at a time** and must answer at once, so it may only use what it has stored from the words before.

A word is a row $x$ of `d` numbers. It goes through the layers from first to last. Every layer first scales its own input,

$$u = \frac{x}{\sqrt{\text{mean}(x^2) + 0.000001}}$$

and then adds something to $x$:

- **Layer `S`** has three rows $a, b, c$ of `d` numbers and a state $h$, zeros at the start. It does $h \leftarrow a \odot h + b \odot u$ and then $x \leftarrow x + c \odot h$, where $\odot$ multiplies number by number.
- **Layer `A`** has three matrices $Q, K, V$ of shape (d, d). It looks at the last `w` words, **the current one included** (fewer at the start of the text). With $u_s$ the scaled input of this layer at word $s$, the weights are the softmax over these words $s$ of $(Q u) \cdot (K u_s) / \sqrt{d}$, and it does $x \leftarrow x + \sum_s \text{weight}_s\, V u_s$.

The answer for the word is $x$ after the last layer.

**The fault.** The class in the starter runs, and its answers are right for the pattern `SA` with short texts. When the text has more than `w` words the answers drift away. With a pattern such as `SS` or `AA` they are wrong from the first word on. The reported size of the store is often wrong too.

**Repair the class `WordReader`.**

- `WordReader(layers, d, w)` gets a list of pairs `(kind, parts)`: `("S", (a, b, c))` or `("A", (Q, K, V))`.
- `feed(x)` takes the next word, shape (d,), and returns its answer, shape (d,). It must not change `x`.
- `size()` returns how many numbers the store needs after the words so far: `d` for every layer `S`, and for every layer `A` one key and one value of `d` numbers for each word it can still see now, the current one included.

The program around the class reads the cases, feeds the words one by one and prints the results.
