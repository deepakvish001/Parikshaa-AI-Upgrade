At a coaching centre in Indore, every student gets a locker with a code like `KA05MX9`. The code mixes **letters** (capital or small) and **digits**. To check that nobody has changed a code, the guard Ramesh ji writes down two numbers for it in his register:

- the **sum of its digits** (for `KA05MX9` that is 0 + 5 + 9 = 14);
- the **number of letters** in it (K, A, M and X, so 4).

You get one code `s`. **Print the sum of its digits and the number of its letters.**

Write two small functions:

- `digitSum(s)` returns the sum of the digits in `s`, where the character `7` is worth 7;
- `letterCount(s)` returns how many characters of `s` are letters.

The program around them reads the code and prints both answers on one line. If the code has no digits, the sum is 0; if it has no letters, the count is 0.
