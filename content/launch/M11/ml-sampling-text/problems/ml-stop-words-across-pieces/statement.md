Stop a generator that writes its line in **pieces** as soon as the text written so far contains a **stop word**.

A piece can be a word, half a word or a single letter. The pieces are glued together with nothing between them; a space is written as `_`. A stop word can begin in one piece and end in a later one. After each piece, look at the text so far:

- If it contains no whole stop word, the next piece is read.
- If it contains at least one, reading ends. Of all stop words in the text so far, take the place where the **earliest** one **begins**. The text before that place is kept; everything from there on is thrown away.

If no stop word ever appears, all pieces are read and the whole text is kept.

**Write `cut_at_stop(pieces, stops)`.** Both are lists of strings that are not empty. Return the kept text, which may be empty, and the number of pieces read.
