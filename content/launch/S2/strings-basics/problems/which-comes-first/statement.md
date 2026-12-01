At Sunrise Public School, the office computer keeps the class list in **dictionary order**. Mrs. Iyer wants to check, for two names, which one the computer puts first.

The computer compares two words like this. It looks at the first characters. If they are different, the word whose character has the **smaller character code** comes first. If they are the same, it looks at the second characters, and so on. If one word runs out first (it is the start of the other), the **shorter** word comes first.

Character codes put **every capital letter before every small letter**: `A` is 65 and `Z` is 90, while `a` is 97 and `z` is 122. So `Zoo` comes before `apple`.

You get `t` pairs of words. **For each pair, print the word that comes first. If the two words are exactly the same, print `EQUAL`.**

Write the function `firstInOrder(a, b)`. It returns `a`, `b` or `"EQUAL"`. The program around it reads the words and prints what your function returns.
