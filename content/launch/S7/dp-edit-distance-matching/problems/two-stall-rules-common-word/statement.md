A fair has two gates. Gate one accepts a token code that fits its rule `p`, and gate two accepts a code that fits its rule `q`. A code is made of small letters. In a rule, a small letter means that letter, `?` means any one letter, and `*` means any run of letters, also an empty one. The whole code must fit.

**Find the shortest code that both gates accept. If several are shortest, take the one that comes first in dictionary order. If there is none, say `-1`.** The code may be empty.

Write the function `commonWord(p, q)` (in Python and C: `common_word`).
