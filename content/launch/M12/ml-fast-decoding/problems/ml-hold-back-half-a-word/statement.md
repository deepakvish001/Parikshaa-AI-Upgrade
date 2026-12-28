A chat page shows the model's text while it is being written. The text arrives in small **pieces**. The model must stop at certain **stop strings**, and the reader must never see any part of the stop string that ends the text. What was sent cannot be taken back.

Read the text letter by letter, across the pieces. The text **stops** at the first letter after which the text read so far ends with a stop string. If several stop strings end at that letter, the longest one counts. Everything before that stop string is to be shown; the stop string and all that comes later is thrown away.

After each piece, send **as much as is safe**:

- If the text has stopped, send what is left before the stop string. For all later pieces send nothing.
- If not, hold back the **longest** ending of the text that is also the beginning of some stop string (shorter than that whole stop string), and send all letters before it that were not sent yet. If there is no such ending, hold nothing.

When the last piece has been handled and the text never stopped, send what is still held.

**Write `send_safely(pieces, stops)`.** Both are lists of strings. Return a list with one string more than there are pieces: what is sent after each piece, and at the end the final part. Use `""` where nothing is sent.
