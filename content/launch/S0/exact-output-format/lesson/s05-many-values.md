Problems often ask for several values on one line, like `85 90 78` or `5/8/2026`. Build the line piece by piece: value, separator, value, separator, value, newline.

- **C++:** `cout << a << " " << b << " " << c << "\n";`
- **Java:** `System.out.println(a + " " + b + " " + c);`

In Java, be careful with `+` between two numbers. `System.out.println(a + b)` with `a = 2` and `b = 3` prints `5`, because `+` adds numbers. Put a text piece first or between them: `a + " " + b` prints `2 3`.

Count the separators: 3 values need **2** separators, not 3. A separator after the last value puts a space at the end of the line. Our judge forgives that, but stricter judges do not.
