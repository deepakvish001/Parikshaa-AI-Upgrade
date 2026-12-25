A police control room has `k` radio tapes, numbered `1` to `k`. The text on tape `i` is a string of small letters.

A forger builds a fake message like this. From tape `1` he cuts one **clip**: a continuous piece of the text, which may also be empty. Then he does the same with tape `2`, then tape `3`, and so on up to tape `k`. He joins the `k` clips in this order.

**Count the different messages he can build.** Two messages are the same if they are the same string, no matter how they were cut. The empty message counts too. The answer can be huge, so give it modulo `1000000007`.

Write the function `countMessages(tapes)` (in Python and C: `count_messages`) that returns this number.
