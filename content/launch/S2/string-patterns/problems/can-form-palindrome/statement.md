You get `t` words. The letters of each may be put in any order, but **all** must be used. **For each word, say whether its letters can be rearranged into a palindrome (the same from both ends). If they can, also print the smallest such palindrome in dictionary order.** For example, with `c`, `h`, `a`, `i` it cannot be done.

Write the function `smallestPalindrome(w)`. It gets one word and returns the smallest palindrome that uses exactly its letters, or an empty string if there is none. The program around it reads the words and prints `YES` and your palindrome, or `NO`.

Every tile must be used exactly once. "Smallest in dictionary order" means the one that would come first in a dictionary: `abba` comes before `baab`, because at the first place where they differ, `a` is smaller than `b`. A word of one letter is already a palindrome.
