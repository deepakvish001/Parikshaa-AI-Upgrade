Some characters cannot be typed straight inside quotes. A `"` would end the text, and a newline would break the line of code. So we write them with a **backslash** `\` in front. This pair is called an **escape sequence**.

The four you need now are in the table above: `\n` (newline), `\t` (tab), `\"` (a double quote) and `\\` (one backslash). They work the same way in C++ and in Java.

Two traps:

- A single backslash before a normal letter does not print a backslash. To print `C:\data`, write `"C:\\data"`.
- A **tab** is one character, not a group of spaces. If the expected output has a tab, print `\t`; if it has spaces, print spaces. They look alike on screen and are different to the judge.
