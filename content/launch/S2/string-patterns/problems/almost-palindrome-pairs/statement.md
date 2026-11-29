Gupta uncle is repainting the signboard of his general store. His grandson wants the name on the board to be a palindrome, so that it reads the same from both ends. The painter can **change one letter** into another letter for a fixed fee, but he never adds, removes or moves letters. Gupta uncle wants to pay for as **few changes** as possible.

You get `t` words. **For each word, print the smallest number of changes that turn it into a palindrome, and the palindrome you get.**

Many palindromes may need the same smallest number of changes. Print the one that is **smallest in dictionary order**: from `ab` you can make `aa` or `bb` with one change, and `aa` comes first.

Write two functions. `countChanges(w)` returns the smallest number of changes. `fixWord(w)` returns the smallest palindrome that those changes can give. The program around them reads the words and prints the number, one space, and the palindrome.

A word that is already a palindrome needs `0` changes and stays as it is. In a word of odd length, the middle letter has no partner, so it never needs a change. Words can be very long, so look at each letter only a few times.
