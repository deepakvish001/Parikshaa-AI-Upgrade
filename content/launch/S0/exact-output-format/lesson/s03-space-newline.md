A **space** is a character, like a letter. `Total: 5` has a space after the colon; `Total:5` does not. They are different outputs.

A **newline** ends a line. In C++ you print it with `"\n"`. In Java, `println` prints it for you and `print` does not.

| Code (C++) | Output |
|---|---|
| `cout << "A" << "B";` | `AB` |
| `cout << "A" << " " << "B";` | `A B` |
| `cout << "A" << "\n" << "B";` | `A` on line 1, `B` on line 2 |
| `cout << "A" << "\n\n" << "B";` | `A`, a blank line, then `B` |

Rules of thumb:

- **One line of output → one newline at its end.**
- When values share a line, put **exactly one space** between them unless the statement shows something else.
- A **blank line** is a newline with nothing before it. Print one only when the expected output has one.
