Tokenize each word with WordPiece: always take the longest piece (**stamp**) that fits, from left to right.

There are two kinds of stamps:

- a stamp like `post` may only be used at the **start** of a word;
- a stamp like `##er` may only be used **inside** a word, after another stamp. The `##` is a continuation mark: it says "I go on from the stamp before me" and is not printed.

`stamps` is the list of `v` different stamps, and the id of `stamps[k]` is `k`. At every place take the **longest** stamp of the right kind whose letters come next in the word. Never go back to change a stamp already used.

If at some place no stamp fits, the **whole word** is given up: its only id is the unknown id `v`, and the stamps already used for it do not count. A word with **more than** `limit` letters is not tried at all; it also gets only `v`.

For example, with the stamps `po`, `post`, `##er`, `##e`, the word `poster` is `post` and `##er`. The word `posts` gets stuck at its last letter, so it is just the unknown id 4.

**Write `stamp_words(words, stamps, limit)`.** Return a list with one list of ids for each word.

The program around your function reads the cases and prints the results.
