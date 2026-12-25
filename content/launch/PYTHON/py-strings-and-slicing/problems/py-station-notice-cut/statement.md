A railway station receives notices such as `TRAIN12:leaves at 10:45`. The part before the **first** `:` is the label and everything after it is the message. A message may contain more `:` characters. A notice with **no** `:` has an empty label, and the whole notice is its message.

**Write the function `read_notice(notice, word)`.** It returns a tuple `(label, message, at)`. `at` is the index (from `0`) in the **message** where `word` first appears, or `-1` when the message does not contain it. Capital and small letters are different.

The program around the function reads the notices and prints what you return.
