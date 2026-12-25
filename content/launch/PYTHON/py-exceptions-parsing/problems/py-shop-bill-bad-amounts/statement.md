A shop assistant typed `n` amounts into the computer, one on each line. Some lines are not whole numbers at all, such as `ten`, `12.5` or an empty line.

**Write the function `read_amount(text)`.** It returns `int(text)`. If `int` cannot convert the text, it returns `None` instead of crashing. Whatever `int` accepts counts as a number, so `-20`, `+5` and `0` are all good.

The program around the function is written for you. It prints every number, or `bad` for a line that gave `None`, and at the end the total of the good amounts and the count of bad lines.
