Bunty runs a sticker shop near the bus stand in Kochi. His machine prints a name on a sticker from the word he types. Today a customer noticed a slip: Bunty typed one wrong character **everywhere** it appears, for example `a` in place of `e`.

You get the typed word `s`, the wrong character `x` and the right character `y`. **Print the word with every `x` replaced by `y`.** All other characters stay as they are.

Write the function `replaceChar(s, x, y)`:

- in **C++** and **C**, change `s` in place (a C++ `string` can change);
- in **Java**, **Python** and **JavaScript**, a string cannot change, so return a **new** string.

The program around it reads the input and prints the word.

Capital and small letters are different: if `x` is `a`, a capital `A` is not changed. If `x` does not appear, or `x` and `y` are the same, the word is printed unchanged.
