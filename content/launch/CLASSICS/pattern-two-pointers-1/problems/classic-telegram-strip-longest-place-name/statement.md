The old telegraph machine at the Sitapur post office prints extra letters. A strip comes out as a string `s`. The clerk has a list of `k` names, and she knows that a name can be read from the strip if she can get it by **erasing** some letters of `s` (maybe none). The letters that stay keep their order.

**Find the longest name in the list that can be read from the strip.** If several such names have the same longest length, take the one that comes first in alphabetical (dictionary) order. If no name can be read, the answer is `-`.

Each name is checked against the whole strip on its own. The list may hold the same name more than once.

Write the function `longestName(s, words)` (in Python and C: `longest_name`) that returns the answer.
