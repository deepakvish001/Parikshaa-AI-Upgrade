Read the constraints first. With 10^5 or more numbers in the input, or 10^5 or more lines in the output, I/O matters, and your template already handles it. 3 signs that the verdict is about I/O, not your idea:

- **TLE on big tests with a fine complexity:** look for `endl`, `Scanner`, `System.out.println` in a loop, or a missing `cin.tie(nullptr)`.
- **Empty or cut output in Java:** a missing `out.flush()`.
- **Wrong Answer on the 1st text line:** `getline` or `nextLine()` read the leftover end of the line before.

Interviews rarely test I/O, since you write a function. Online assessments and ICPC do: the input is big and there is no time to debug a reader, so paste your own template.
