In the common room of Vivekananda Hostel, Imran and Deepa play **Lambi Baat** after dinner. Each of them says one word, and the referee writes both words on a slate. The **longer word wins**.

If both words have the **same length**, the word that comes **first in dictionary order** wins. Dictionary order compares the words character by character using character codes, so every capital letter comes before every small letter: `Kite` comes before `kite`, and `Zebra` before `apple`.

You get `t` rounds. **For each round, print the winning word.**

Write the function `longerWord(a, b)`. It gets the two words and returns the winner. The program around it reads the rounds and prints what your function returns.

If both players say the very same word, print it once. Use your language's string comparison: `a < b` in C++, `a.compareTo(b) < 0` in Java.
