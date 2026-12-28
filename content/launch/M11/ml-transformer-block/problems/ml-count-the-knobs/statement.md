"This model has 124 million parameters." A **parameter** is one number the training may turn, like a knob. Work the number out yourself, part by part.

The model writes text token by token (a token is a word or a piece of one). Each token is a list of `d` numbers. These are its parts:

1. **words**: a table with one row of `d` numbers for each of `vocab` tokens.
2. **places**: a table with one row of `d` numbers for each of `ctx` positions.
3. **attention**, in every layer: four matrices of shape `(d, d)`, for queries, keys, values and the mix at the end. The `heads` only cut the `d` numbers into equal pieces.
4. **feed-forward**, in every layer: one matrix `(d, hidden)` and one matrix `(hidden, d)`.
5. **norms**: every layer has 2 of them, and 1 more stands after the last layer. A norm has a gain of `d` numbers and a shift of `d` numbers.
6. **output**: a matrix `(d, vocab)` that gives every token a score. It never has a bias.

Two switches change the count:

- `bias = 1`: each matrix of parts 3 and 4 has a **bias** too, one number for each of its **output** columns, and the norms have their shift. `bias = 0`: no biases, and no shift in any norm.
- `tied = 1`: the output uses the table of part 1 again, so part 6 adds 0. `tied = 0`: it has a matrix of its own.

**Write `count_knobs(vocab, ctx, d, layers, heads, hidden, bias, tied)`.** All arguments are Python whole numbers. Return a list of seven whole numbers: words, places, attention, feed-forward, norms, output, and the total. Attention, feed-forward and norms are counted over **all** layers. Every digit must be right.

The program around your function reads the cases and prints the results.
