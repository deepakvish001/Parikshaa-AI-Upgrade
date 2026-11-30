Mistakes show up at three different moments:

1. **Compile error (CE).** The code breaks a rule of the language, so it cannot even be translated. Nothing runs. Example: a missing `;`.
2. **Runtime error (RE).** The code is legal and starts running, but it hits something impossible and stops. Example: dividing by zero, like `10 / 0`. (Later you will meet other runtime errors, like reading outside an array in S2.)
3. **Wrong answer (WA).** The program runs to the end without any error, but prints something different from what was asked. Example: lines in the wrong order.

**Each kind needs a different first step.** For CE, read the message. For RE, find the line where it stopped and the input that caused it. For WA, compare your output with the expected output.
