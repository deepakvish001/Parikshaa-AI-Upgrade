- **Printing without a newline.** C++ uses `cout << "*";` and ends the row with `cout << "\n";`. Java uses `System.out.print("*");` and ends the row with `System.out.println();`. In Java, `println` inside the inner loop is the classic mistake: every star goes on its own line.

```cpp
cout << "*";     // stays on the same line
cout << "\n";    // ends the row
```

```java
System.out.print("*");   // stays on the same line
System.out.println();    // ends the row
```

- **Trailing spaces**, in both: a judge with a strict checker gives WA for a space after the last character of a line. Read the output rules of the statement; when in doubt, print none.
- **Speed.** Big patterns print a lot of characters. In C++, `"\n"` is faster than `endl`, which also flushes the output each time. In Java, very many `print` calls are slow; a faster way to build the output comes in a later chapter.
- **Shortcuts exist:** C++ `string(k, '*')` and Java `"*".repeat(k)` make k stars at once. For now, write the loop: the loop is where you see the count.
