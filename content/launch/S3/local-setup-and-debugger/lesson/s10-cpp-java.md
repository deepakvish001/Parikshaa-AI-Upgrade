**C++:**

- The local check build: `g++ -std=c++17 -O2 -Wall -Wextra -fsanitize=address,undefined -D_GLIBCXX_DEBUG a.cpp`. Add `-g` for line numbers in the reports.
- The sanitizer build is slow: use it only for local checks. The judge builds with `-O2`, and your speed is measured on that.
- Bad indexes, unset variables and signed overflow are undefined behaviour: no exception, and maybe even a right answer on your machine. Only the flags make them loud.

**Java:**

- Run locally with `javac Main.java && java -ea Main < in.txt`.
- `assert` works only with `-ea`; without it, every `assert` line is skipped. The judge runs without `-ea`, so an `assert` is a local guard, never part of the logic.
- Bad indexes throw with a line number; an unset variable does not compile. Overflow stays silent.
- IntelliJ's debugger works at once: no flags, no config file.

**Back to Parikshaa.** When the local tests pass, copy the whole file, imports included, into the problem page's editor and submit. The judge reads stdin and writes stdout, just like `./a < in.txt`: remove any prompt such as "Enter n:" and any debug print. For Java, the judge saves your code as `Main.java`, so the public class must be called `Main`, with no `package` line.
