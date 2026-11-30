Gupta uncle runs a small kirana shop. Every evening he writes down the day's **profit or loss** in rupees: a profit is a positive number, a loss is a negative number, and a day with no profit and no loss is `0`.

His nephew Rohan wants to send the whole list to the family group in one message, like this: `120, -45, 0, 300, -7`.

You get `n` numbers. **Print all of them on one line, joined by a comma and a space (`, `).** Keep them in the same order. Put nothing after the last number: no comma, no space.

Write the function `joinWithCommas(values)`. It gets the list of numbers and returns the finished line as a string. The program around it reads the input and prints what your function returns.

The list can have up to `100000` numbers, so the line can be long. Build it with `+=` in C++ or a `StringBuilder` in Java; writing `s = s + ...` in a loop copies the whole string each time.

If there is only one number, print just that number.
