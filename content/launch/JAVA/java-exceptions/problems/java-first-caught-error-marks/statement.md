A class teacher typed the register of a test in a hurry. Most entries are marks, but some are words such as `AB`, or typing mistakes such as `4o`.

**Write the method `static String readMark(String word)`.** If `word` is a whole number that fits in an `int`, return `mark ` followed by the number. Otherwise return `skip ` followed by the word exactly as it is.

A whole number is an optional `+` or `-` sign followed by digits. The number is printed in the normal way, so `007` gives `mark 7`. A negative mark is a penalty and is valid.

The program around the method reads the entries, prints your answer for each one and then prints the total of all the marks.
