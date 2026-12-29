Print a note on a strip exactly `w` characters wide, splitting words and justifying lines. A dot `.` is printed instead of a space. Take the words in order and fill one line at a time.

For the next word (or what is left of it):
1. If it fits on the current line, put it there. It needs one dot before it when the line already has something.
2. If it does not fit, count the free places `f` left after that one dot (`f = w` on an empty line). If `f ≥ 3`, put its first `f - 1` letters and a hyphen `-` there. The line is now full, and the rest of the word goes on as a new word.
3. Otherwise end the line and try again on an empty line.

Then each finished line is padded to width `w`. **In every line except the last one**, a line with two or more pieces gets extra dots in the gaps: all gaps differ by at most one dot, and the **left** gaps get the extra ones. A line with one piece, and the last line, keep single dots between pieces and get dots at the end.

**Print the lines of the strip.** Write the function `printStrip(w, words)` (in Python: `print_strip`; in C it prints the lines).
