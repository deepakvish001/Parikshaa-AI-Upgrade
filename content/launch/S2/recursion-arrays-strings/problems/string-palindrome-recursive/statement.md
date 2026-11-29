Riya paints name boards at the Diwali mela. She gives a small discount for words that read the same from left to right and from right to left, such as `level`, `noon` or `malayalam`. Such a word is a **palindrome**.

You get `t` words. For each word, **print `YES` if it is a palindrome and `NO` if it is not.**

Write it with one recursive function and no loop:

- `isPal(s, i, j)` returns true if the part `s[i .. j]` is a palindrome. The first call is `isPal(s, 0, n - 1)`.
- The base case is `i >= j`: zero or one letter is left, and that always reads the same both ways.
- In the recursive case, if `s[i] != s[j]` the answer is false. Otherwise the answer is `isPal(s, i + 1, j - 1)`.
- Pass the word **by reference** with the two indexes (`const string&` in C++). Do not build a reversed copy or a shorter substring.

A word of one letter is a palindrome. The recursion goes at most 2501 calls deep.
