A sound engineer studies a song written as a string `s`, one lowercase letter for each note.

Start two players at two **different** places `i` and `j` of the song. They play note by note together. The **echo** of the pair is the number of notes they play before the two notes first differ, or before one of them reaches the end of the song.

The **echo score** of place `i` is the sum of the echoes of `i` with every other place `j`.

**Find the echo score of every place, from the first to the last.**

Write the function `echoScores(s)` (in Python and C: `echo_scores`) that returns the list of scores.
