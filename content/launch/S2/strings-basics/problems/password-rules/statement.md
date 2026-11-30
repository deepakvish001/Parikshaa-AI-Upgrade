Tanvi is building the sign-up page for **Utsav**, her college fest. Every student picks a password, and the page must say at once if it is strong enough. A password is **strong** when all five rules hold:

1. its length is **at least 8**;
2. it has at least one **capital letter** (`A`-`Z`);
3. it has at least one **small letter** (`a`-`z`);
4. it has at least one **digit** (`0`-`9`);
5. it has at least one **special symbol**, which means one of these 8: `!@#$%^&*`.

If the password is strong, print `STRONG`. If not, the page shows only the **first rule that fails**, in the order above: `SHORT`, `NO_UPPER`, `NO_LOWER`, `NO_DIGIT` or `NO_SPECIAL`.

You get `t` passwords. **For each one, print `STRONG` or the name of the first rule it breaks.**

Write the function `checkPassword(p)`. It gets one password and returns one of the six words. The program around it reads the passwords and prints what your function returns.

A password can also contain the symbols `-`, `_` and `.`. They are allowed, but they are **not** special symbols. A password that breaks several rules still gets only one word: the first rule in the list.
