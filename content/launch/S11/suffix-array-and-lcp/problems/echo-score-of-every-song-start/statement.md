A song is a string `s` of lowercase letters. For two **different** places `i` and `j`, their **echo** is the number of letters that match from both places onward, before the first difference or before one of them reaches the end of the song.

The **echo score** of place `i` is the sum of the echoes of `i` with every other place `j`. **Find the echo score of every place, from the first to the last.**

Write the function `echoScores(s)` (in Python and C: `echo_scores`) that returns the list of scores.
