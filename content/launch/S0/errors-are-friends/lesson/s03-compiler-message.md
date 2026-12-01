Here is a C++ program with a missing semicolon at the end of the `cout` line, and what `g++` says:

```text
main.cpp:6:37: error: expected ';' before 'return'
    6 |     cout << "Cups: " << cups << "\n"
      |                                     ^
      |                                     ;
    7 |     return 0;
```

Read it in three parts: `main.cpp:6:37` is the **file, line 6, column 37**. `error:` says it is an error, not a warning. `expected ';' before 'return'` is the **reason**. The little `^` points at the spot, and `g++` even shows the `;` it wanted.

Java says the same thing in its own words:

```text
Main.java:4: error: ';' expected
        System.out.println("Cups: " + cups)
                                           ^
1 error
```

Three rules for compiler messages:

- **Fix the first error first.** One mistake can cause ten messages below it. Fix the top one and compile again.
- **Look at the line above too.** A missing `;` is often reported at the start of the next line, because that is where the compiler noticed.
- **Read the words, not just the line number.** `expected ';'`, `was not declared`, `cannot find symbol` each tell you the kind of mistake.
