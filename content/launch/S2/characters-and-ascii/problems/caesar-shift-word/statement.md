Ira and Kabir live in the same hostel. They pass short notes across the mess table, and they do not want the warden to read them. So they use a simple code: **every letter of the word moves `k` places forward in the alphabet**.

After `z` the alphabet starts again at `a`. So with `k = 3`, the letter `x` becomes `a`, `y` becomes `b` and `z` becomes `c`.

The word has only lowercase letters. The number `k` can be very big, up to 10^9.

**Print the coded word.**

Write the function `shiftWord(s, k)`. It gets the word `s` and the number `k`, and returns a new word of the same length. The program around it reads the input and prints the word your function returns.

When `k` is 0, the word does not change. Moving 26 places brings every letter back to itself.
