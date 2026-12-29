**Return the lines of a text justified to exactly `width` characters each.** A space is shown as a dot `.`, so you use dots.

Take the words in order. Put into each line **as many words as fit**, with at least one dot between neighbouring words. Then:

- In every line except the last, spread the dots so that the gaps between words are as equal as possible. If they cannot be equal, the **left gaps get one more**.
- A line with one word has all its dots after the word.
- The **last line** has single dots between words and the remaining dots at its end.

Write the function `justify(words, width)`.
