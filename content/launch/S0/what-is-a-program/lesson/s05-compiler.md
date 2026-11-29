The CPU does not understand C++ or Java. It understands only **machine code**, long lists of tiny numeric instructions. So your code must be translated first.

**C++:** a program called a **compiler** (on our judge, `g++` with C++17) reads your whole file. If the file follows the rules of C++, it writes machine code. Then the machine code runs. If even one rule is broken (a missing `;`, a wrong bracket), the compiler stops and prints a **compile error**. Nothing runs.

**Java:** the compiler `javac` turns your file into **bytecode**, a middle language. Then the **JVM** (Java Virtual Machine) reads the bytecode and runs it. On our judge your Java class must be called `Main`, because the JVM is told to start from `Main`.

So there are two moments: **compile** (check the rules and translate) and **run** (do the steps with the real input). Different mistakes show up at different moments; the next chapters name them.

**The judge** is the program that checks your solution. When you press Submit, it compiles your code, runs it on many hidden tests, and compares your output with the expected output, character by character. If every test matches within the time limit, you get **Accepted**. The judge never reads your code to "understand" it. It only looks at what you print.
