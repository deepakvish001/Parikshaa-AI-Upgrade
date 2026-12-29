A tape has `n` marks and a code word has `m` marks. Every mark is a dot `.`, a dash `-`, or `?` if it cannot be read, on the tape and in the word.

Lay the word on the tape at start `s`, over places `s, ..., s+m-1`. Place `j` of the word is a **slip** if the tape mark and the word mark are both readable and different. A `?` never makes a slip.

**Find every start with at most `2` slips, and for each of them say which places of the word are the slips.**

Write the function `nearMatches(tape, word)` (in Python and C: `near_matches`). Each result is a start and its slip places.
