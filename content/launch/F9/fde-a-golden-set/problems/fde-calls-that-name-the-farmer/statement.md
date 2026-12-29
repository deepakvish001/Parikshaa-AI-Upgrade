The test questions for a crop advice line come from recorded calls. Next week the file goes to an outside team, and the line's lawyer writes: "No farmer may be found from this file." The words around the names must stay, or the questions are of no use.

**Write `take_out(call)`.** `call` is a dict with `name` (one or more words, or `null` when the caller did not say it), `village` (one word or `null`) and `text`, the question as typed. Return the text with the personal words replaced.

The words of `text` are separated by single spaces. Look at each word by itself. Set aside the marks `. , ? !` at its two ends; what is left is its **middle**. Take the first rule that fits:

1. The middle is equal to one of the words of `name`: it becomes `[name]`.
2. The middle is equal to `village`: it becomes `[village]`.
3. The middle, without its `+` and `-`, is made of digits only and has **10 or more** of them: it becomes `[number]`.
4. Otherwise the word stays exactly as it is.

Capital and small letters are equal in rules 1 and 2. The marks that were set aside go back to their places.
