When the output is wrong and you cannot see why, **make the program tell you what it is doing.** Add a line that prints the values of your variables at the point you are unsure about:

- C++: `cerr << "DEBUG seats=" << seats << "\n";`
- Java: `System.err.println("DEBUG seats=" + seats);`

`cerr` and `System.err` write to the **error stream**, not to the normal output. When you press Run, the Studio shows them separately, and the judge compares only the normal output. Start the line with `DEBUG` so it is easy to find.

The method has four steps:

1. Guess where the value first goes wrong.
2. Print the variables there.
3. Run and compare the printed values with what you worked out by hand.
4. When you have found the bug, fix it and **delete every debug line** before you submit.

> **Note:** Debug with `cerr` or `System.err`, never with `cout` or `System.out`. A forgotten `cout << "DEBUG..."` becomes part of your answer and turns an Accepted into a Wrong Answer.
