The telegraph office in Katni has a display board in its lobby. A clerk types a message key by key, and the board shows the message as it is right now. A key is either a lowercase letter, which is added at the end, or `<`, which erases the last letter. On an empty board `<` does nothing.

The inspector has a list of words. **After every key**, he counts how many times each word can be seen on the board (occurrences may overlap), and adds this to that word's total. So a word that stays on the board for ten keys is counted ten times.

**Print the total of every word, in the order of the list.** The list may hold the same word twice.

Write the function `screenTime(keys, words)` (in Python and C: `screen_time`) that returns the totals.
