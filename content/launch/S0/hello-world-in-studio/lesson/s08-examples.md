**Example 1: one fixed line.** Print `Hello, Studio!`. No input. Count the pieces: the word `Hello`, a comma, one space, `Studio`, `!`. In C++ the newline is `"\n"`; in Java `println` adds it.

**Example 2: use the input.** The starter reads one word into `name`. Print `Hello, <name>!`. For the input `Meera` the output is `Hello, Meera!`. The fixed text is in quotes; the variable is not. Putting `name` inside quotes would print the word `name` itself, not `Meera`.

**Example 3: two lines.** The input is a city. Print `Welcome to <city>` on the first line and `Enjoy your stay` on the second. Two lines means two newlines: two `"\n"` in C++, two `println` in Java. If you forget the first newline, both texts land on one line and the answer is wrong.

Run each example, then change the input and run again. In Example 2, try your own name. In Example 3, try a city with a long name.
