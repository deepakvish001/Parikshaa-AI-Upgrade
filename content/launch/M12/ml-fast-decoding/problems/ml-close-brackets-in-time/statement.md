A model writes code token by token, and the text may be at most `T` tokens longer. A reply that is cut off with open brackets is useless. So before each choice we block every token that would break the brackets, or leave too many of them open.

There are three kinds of brackets: `()`, `[]` and `{}`. All other characters are free and do not matter. A text is **right so far** if every closing bracket closes the latest bracket that is still open, and is of the same kind.

`start` is the text already written. It is right so far, and may have open brackets. `vocab` is a list of `V` tokens; each is a string of one or more characters and may hold several brackets, like `])` or `}{`. Token number `V` is the special **end** token.

At step `i` (from 0 to `T - 1`) a token of `vocab` is **allowed** if both hold:

- after adding all its characters, in order, the text is right so far;
- the number of brackets then open is at most `T - 1 - i`, the number of steps left after this one.

This is the whole rule for time: one step is counted for each open bracket, even if some token could close two at once. The end token is allowed only when no bracket is open; choosing it stops the writing.

`scores` has shape `(T, V + 1)`: `scores[i, w]` is the score of token `w` at step `i`, whatever was written before. At each step choose the allowed token with the **highest** score; on a tie, the smallest token number.

**Write `write_closed(start, vocab, scores)`.** Return two lists of integers of the same length: the chosen token numbers (with `V` at the end if it was chosen), and how many tokens were allowed at each of those steps, the end token included. Do not change the inputs.

The input makes sure that some token is always allowed: `vocab` holds the single tokens `)`, `]` and `}`, and `start` has at most `T` open brackets. The scores are given, so no model runs here.
