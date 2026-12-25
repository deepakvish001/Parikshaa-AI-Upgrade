A school has a register of `n` student names. Nobody may change it. For a name board, the peon keeps asking: of these two names, which one is **longer**?

**Write the function** `const string& longerName(const string& a, const string& b)`. It returns the longer of the two strings. If both have the same length, it returns `a`.

It must give back **the very string that was passed in**, not a copy of it. The program around it checks where the returned string lives in the register and prints that position. It prints `0` if the string is not one of the two register entries. The register is `const`, so the function cannot change it.
