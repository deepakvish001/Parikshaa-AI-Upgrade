Write `const string& longerName(const string& a, const string& b)`: return the longer of the two names. If both have the same length, return `a`.

You must give back **the very string that was passed in**, not a copy. The names come from a register of `n` student names that is `const`, so you cannot change it. The program checks where the returned string lives in the register and prints that position. It prints `0` if the string is not one of the two register entries.
