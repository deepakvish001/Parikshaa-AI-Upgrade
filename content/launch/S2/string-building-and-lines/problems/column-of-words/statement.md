In Hall 3, you get some lines, one per bench, with the names on that bench from the window side. One bench can have 1 name and the next 5. There can be **more than one space** between two names, and spaces at the start or end of a line. Print the names **by seat** instead: first everyone in seat 1 of every bench, then seat 2, and so on.

Let `m` be the largest number of names on one bench. **Print `m` lines: line `j` has the `j`-th name of every bench that has one, in bench order, with one space between two names.** A bench with fewer than `j` names is simply skipped on line `j`.

Write the function `columns(lines)`. It gets the list of lines and returns the whole output as one string, with every output line ending in a new line. The program around it reads the lines and prints what your function returns, once.

Read every line **whole** (`getline` in C++, after finishing the line that held `n`; `BufferedReader.readLine` in Java), and split it into words with a `stringstream` or a `StringTokenizer`. Do not use `split(" ")`: it makes empty words when there are two spaces in a row.

One bench can have a very long line while thousands of others have one name. A line with 2 names should cost about 2 steps, not `m` steps.
