Replace a caller's name, village and phone number in a question, and leave every other word as it is.

The test questions of a crop advice line come from recorded calls. The file goes to an outside team, so no farmer may be found from it.

**Write `take_out(call)`.** `call` is a dict with:

- `name`: one or more words, or `null` when the caller did not say it;
- `village`: one word or `null`;
- `text`: the question, its words separated by single spaces.

For each word of `text`, set aside the marks `. , ? !` at its two ends; what is left is its **middle**. Take the first rule that fits:

1. The middle is one of the words of `name`: it becomes `[name]`.
2. The middle is `village`: it becomes `[village]`.
3. The middle, without its `+` and `-`, is only digits, **10 or more** of them: it becomes `[number]`.
4. Otherwise the word stays exactly as it is.

Capital and small letters are equal in rules 1 and 2. The marks go back to their places.

**Return the text with these words replaced.**
