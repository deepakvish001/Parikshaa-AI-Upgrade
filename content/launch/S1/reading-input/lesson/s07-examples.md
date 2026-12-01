**Example 1: two numbers, the other way round.** Read `first` and `second`, print `second first`. The C++ tab gets `14 9` on one line; the Java tab gets `14` and `9` on two lines. The code is the same kind of code: reads skip newlines, so only the order matters.

**Example 2: a word, then a number.** `Kiran 12` → `Kiran is 12`. The word stops at the space; the number comes next. If you swapped the two reads, C++ would try to read `Kiran` as a number and fail, and Java would stop with an exception.

**Example 3: read straight into the big type.** The distance can be 4000000000, more than 2^31 − 1. So C++ reads it into `long long` and Java uses `in.nextLong()`. Reading it into an `int` would already give a wrong value before any calculation.

**Example 4** (in the section on words and lines) reads an address with spaces using `getline` and `in.nextLine()`. **Example 5** below reads a number and then a line.
