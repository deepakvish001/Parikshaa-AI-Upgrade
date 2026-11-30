In the school computer lab, Ms. Thomas shows her class a small secret: the keyboard does not send letters to the computer. It sends **numbers**. Every key has a code, and the computer stores that code.

Her students press `t` keys, one at a time. For each key, the lab screen must show two things: the **code** of the character, and, if the character is a letter, its **position in the alphabet**.

**For each key, print its code and its alphabet position, or `-` if it is not a letter.**

The position counts from 1: `a` and `A` are 1, `b` and `B` are 2, and so on up to `z` and `Z`, which are 26. A capital letter and its small letter have the same position but different codes.

Write two small functions:

- `codeOf(c)` returns the code of the character `c`;
- `alphabetPosition(c)` returns the position of `c` (1 to 26) if it is a letter, and 0 if it is not.

The program around them reads the keys and prints one line per key. When `alphabetPosition` returns 0, it prints `-`.
