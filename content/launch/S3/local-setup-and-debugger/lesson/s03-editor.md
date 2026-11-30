Any editor works, because you can always compile in the terminal. 2 good free choices:

| | VS Code | IntelliJ IDEA |
|---|---|---|
| Add | the "C/C++" extension by Microsoft; for Java, the "Extension Pack for Java" | nothing: Java and its debugger are built in |
| Terminal | View → Terminal | View → Tool Windows → Terminal |
| Start the debugger | F5, after it makes a `launch.json` for you | the green arrow next to `main` → Debug |

Keep 1 folder per problem: `a.cpp` or `Main.java`, an `in.txt` with the sample input, and an `expected.txt` with the sample output.

**Feeding `in.txt` inside the editor.** In IntelliJ, open the run configuration, choose Modify options → "Redirect input from" and pick `in.txt`. In VS Code, Java's debugger has no such box: set `"console": "integratedTerminal"` in `launch.json` and paste the input into the terminal. For C++, this guard works in any editor:

```cpp
int main() {
#ifdef LOCAL
    if (!freopen("in.txt", "r", stdin)) return 1;
#endif
    // ... the rest of main
}
```

Compile with `-DLOCAL` on your machine and the program reads `in.txt`. The judge does not define `LOCAL`, so there the lines vanish and the program reads stdin as usual.
