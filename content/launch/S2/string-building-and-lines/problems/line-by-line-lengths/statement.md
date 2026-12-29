You get `n` lines. **Print the length of each line, in order, and then print the longest line itself.** If two or more lines share the longest length, print the **first** of them.

A line can be **empty**. A line can have **spaces** anywhere, even at the start and two or more in a row, and **every space counts** as a character. No line ends with a space.

Write the function `buildReport(lines)`. It gets the list of lines and returns the whole output as one string, with every line of the output ending in a new line. The program around it reads the lines and prints what your function returns, once.

Read every line **whole**: in C++ with `getline` (after `cin >> n`, the rest of that first line must be finished first), in Java with `BufferedReader.readLine`. A word reader such as `cin >> s` skips empty lines and stops at spaces.
