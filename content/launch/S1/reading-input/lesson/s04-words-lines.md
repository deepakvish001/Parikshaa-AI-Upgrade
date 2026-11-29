A **word** is a piece with no spaces in it. C++ reads it with `cin >> w;` into a `string`; Java with `in.next()`. For the input `Kiran 12`, the word is `Kiran` and the reader stops at the space.

A **whole line** may contain spaces, like an address `Plot 12, MG Road`. Reading it as a word would give only `Plot`. To read the whole line:

- C++: `getline(cin, s);` reads up to the end of the line, spaces included.
- Java: `in.nextLine()` does the same.

**The trap: a line after a number.** `cin >> gate;` reads `3` and stops **before** the newline that ends that line. A `getline` right after it reads the rest of that same line, which is empty. You get an empty string and the real line is still waiting. The fix in C++ is `getline(cin >> ws, s);`: `ws` skips the newline (and any spaces) first. Our Java `In` box handles this for you: `nextLine()` after a number gives the next line. Example 5 shows it step by step.
