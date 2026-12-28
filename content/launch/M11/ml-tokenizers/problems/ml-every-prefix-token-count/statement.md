At a sorting office you pay for a telegram by **tokens**, the pieces a language model reads. A meter on the desk must show the price while you type: after every letter, the number of tokens of **all the text so far**.

The text is a row of whole numbers, one **symbol** for each letter. A **merge table** joins neighbours: rule number $r$ (its **rank**, from 0) turns `left[r]` followed by `right[r]` into one new symbol, `base + r`. To encode a text:

1. Among all neighbouring pairs of the row, find the one with the lowest rank in the table.
2. Join every place where it stands, from left to right; places that overlap are not both joined.
3. Repeat until no neighbouring pair is in the table. The symbols left are the tokens.

With $x_1 \dots x_n$ as the text, the meter must show

$$c_i = \text{number of tokens of } x_1 \dots x_i, \quad i = 1, \dots, n$$

Take care: one more letter can change tokens that seemed finished. With rank 0 for `b c` and rank 1 for `a b`, the text `a b` is the single token `ab`, but `a b c` is `a` and `bc`. The count can even fall.

**Promise about the table.** Every rule is useful: spell out the new symbol `base + r` as plain symbols, encode that spelling with the whole table, and you get exactly the one token `base + r`. (Any table learned from real text by joining pairs that stand in it has this property.) No spelling is longer than 16 symbols.

**Write `meter_readings(text, left, right, base)`.** `text` is a 1-D `int64` array of shape `(n,)` with symbols from 0 to `base - 1`; `left` and `right` are 1-D `int64` arrays of shape `(m,)`, and `m` may be 0. Return the $n$ counts as a 1-D integer array of shape `(n,)`. Encoding each beginning of the text on its own is far too slow.
