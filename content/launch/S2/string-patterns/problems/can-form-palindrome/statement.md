For Diwali, the children of Shanti Nagar make a long rangoli border out of letter tiles. Pooja didi gives each child a bag of tiles, and the child must lay **all** the tiles in one row so that the row reads the **same from both ends**: a palindrome. The order in the bag does not matter; the child may put the tiles in any order.

Some bags cannot work. With the tiles `c`, `h`, `a`, `i` no row reads the same both ways.

You get `t` words: the tiles of each bag. **For each word, say whether its letters can be rearranged into a palindrome. If they can, also print the smallest such palindrome in dictionary order.**

Write the function `smallestPalindrome(w)`. It gets one word and returns the smallest palindrome that uses exactly its letters, or an empty string if there is none. The program around it reads the words and prints `YES` and your palindrome, or `NO`.

Every tile must be used exactly once. "Smallest in dictionary order" means the one that would come first in a dictionary: `abba` comes before `baab`, because at the first place where they differ, `a` is smaller than `b`. A word of one letter is already a palindrome.
