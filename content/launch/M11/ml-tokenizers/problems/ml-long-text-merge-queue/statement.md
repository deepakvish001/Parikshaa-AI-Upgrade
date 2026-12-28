A sorting office keeps its whole year on one paper roll with no gaps, and wants it as **tokens** (the pieces a language model reads). The roll is already a row of whole numbers, one **symbol** each.

A **merge table** says which neighbours may be joined. Rule number $r$ (its **rank**, counted from 0) joins `left[r]` followed by `right[r]` into one new symbol with the number

$$\text{new} = \text{base} + r$$

The office's rule for joining is:

1. Look at all neighbouring pairs in the row and find the one with the **lowest rank** in the table.
2. Join **every** place where that pair stands, from left to right. Places that share a symbol cannot both be joined: in `a a a` with the rule `a a`, the first two are joined and the third stays.
3. Start again with the new row, until no neighbouring pair is in the table.

The office's program does exactly this: it reads the whole row again for every rule it uses. The answers are right, but a roll of 100000 symbols that uses thousands of rules runs all night. Your function must give **the same row** in a second or so.

**Write `merge_roll(ids, left, right, base)`.** `ids` is a 1-D `int64` array of shape `(n,)` with symbols from 0 to `base - 1`. `left` and `right` are 1-D `int64` arrays of shape `(m,)`; `m` may be 0. Rule `r` uses only symbols smaller than `base + r`, and no pair is in the table twice. Return the final row as a 1-D integer array. Do not change the inputs.
