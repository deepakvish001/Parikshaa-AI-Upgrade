For a space film, the writer invented a language. It uses lowercase English letters, but **in a different order**. The prop team has one page of its dictionary: `n` words, listed from first to last in the new order. The art director wants to paint the alphabet on a wall of the set.

Words are compared as in any dictionary. The first position where two words differ decides: the word with the earlier letter comes first. If one word is the beginning of the other, the shorter word comes first. The same word may appear twice in a row.

**Find an order of all the letters that appear on the page under which the page is correctly sorted.** If several orders work, take the one that is smallest in the usual English order: the earliest possible letter first, then the earliest possible second letter, and so on.

Write the function `scriptOrder(words)` (in Python and C: `script_order`) that returns this order as one string, or `-1` if no order works.
