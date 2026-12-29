**Find an order of all the letters that appear in a list of `n` words under which the list is correctly sorted.** The words use lowercase English letters, but **in a different order**.

Words are compared as in any dictionary. The first position where two words differ decides: the word with the earlier letter comes first. If one word is the beginning of the other, the shorter word comes first. The same word may appear twice in a row. If several orders work, take the one that is smallest in the usual English order: the earliest possible letter first, then the earliest possible second letter, and so on.

Write the function `scriptOrder(words)` (in Python and C: `script_order`) that returns this order as one string, or `-1` if no order works.
