**Write the function `void shout(char *line)`.** It changes the string itself:
- if its last character is `'\n'`, that character is removed;
- every small letter `a` to `z` becomes the capital letter.

All other characters, spaces included, stay as they are. Each line is read with `fgets`, which **keeps the new line character `'\n'` at the end of the line** when there is one. The program around the function is written for you: it reads the lines and prints each one between `[` and `]`, so a new line left in the string is easy to see.
