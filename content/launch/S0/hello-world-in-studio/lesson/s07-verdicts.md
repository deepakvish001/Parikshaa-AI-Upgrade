When you press Submit, the judge compiles your code once and runs it on every hidden test. The first problem it finds decides the verdict:

- **AC (Accepted):** every output matched, within the time limit.
- **WA (Wrong Answer):** the program ran, but on some test the output was different from the expected output.
- **CE (Compile Error):** the code broke a language rule, so it never ran. The message shows the line.
- **RE (Runtime Error):** the program started but crashed, for example by dividing by zero.
- **TLE (Time Limit Exceeded):** the program did not finish in time. Usually a loop runs too many times or never stops.

The table above lists the first thing to check for each one. The next chapter, `errors-are-friends`, practises CE, RE and WA in detail.

> **Note:** A WA on test 7 means tests 1 to 6 passed. Read that as progress, then think about what is special in a test you cannot see: the smallest input, the largest input, a strange case.
