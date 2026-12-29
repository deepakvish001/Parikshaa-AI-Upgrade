You get `n` numbers, each a day's **profit or loss**: positive, negative or `0`. **Print all of them on one line, joined by a comma and a space (`, `)**, like this: `120, -45, 0, 300, -7`. Keep them in the same order. Put nothing after the last number: no comma, no space.

Write the function `joinWithCommas(values)`. It gets the list of numbers and returns the finished line as a string. The program around it reads the input and prints what your function returns.

The list can have up to `100000` numbers, so the line can be long. Build it with `+=` in C++ or a `StringBuilder` in Java; writing `s = s + ...` in a loop copies the whole string each time.

If there is only one number, print just that number.
