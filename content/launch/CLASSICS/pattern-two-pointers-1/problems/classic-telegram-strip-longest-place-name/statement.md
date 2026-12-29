From a list of `k` names, find the longest one that can be got from the string `s` by **erasing** some letters (maybe none). The letters that stay keep their order.

**Find the longest name in the list that can be got this way.** If several such names have the same longest length, take the one that comes first in alphabetical (dictionary) order. If no name can be got, the answer is `-`.

Each name is checked against the whole of `s` on its own. The list may hold the same name more than once.

Write the function `longestName(s, words)` (in Python and C: `longest_name`) that returns the answer.
