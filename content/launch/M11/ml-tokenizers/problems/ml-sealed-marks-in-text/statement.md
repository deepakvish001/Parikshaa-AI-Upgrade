A letter sorting office puts **marks** into its texts, short pieces such as `<end>` that tell the model something about the text. A mark is sealed: it becomes one token with a number of its own, and its letters never mix with the letters around it. All other text is cut by a table of joins, as usual.

Not every mark works in every text. `allowed[i]` is 1 when mark $i$ counts here. When it is 0, its letters are ordinary text like any other.

Read the text from left to right:

1. If one or more **allowed** marks start at this place, take the **longest** of them. Write its number and go on right behind it.
2. If no allowed mark starts here, the letter is ordinary. Go on with the next place.

Ordinary letters that stand together, with no mark between them, form one piece. Every piece is cut on its own by `join_plain(codes, table)`, which is **ready in the starter**: it returns the list of tokens of one piece.

**Write `encode_with_marks(text, marks, mark_ids, allowed, table)`.** `text` is a 1-D `int64` array of code points. `marks` is a list of 1-D `int64` arrays of code points with different lengths, `mark_ids` and `allowed` are `int64` arrays with one number per mark, and `table` is an `int64` array of shape `(m, 3)` with rows `left, right, made`, the top row first in rank. Return a 1-D integer array with all tokens in text order. The marks come in any order, and one mark may be the beginning of another. Do not change the inputs.

The program around your function reads the cases and prints the results.
