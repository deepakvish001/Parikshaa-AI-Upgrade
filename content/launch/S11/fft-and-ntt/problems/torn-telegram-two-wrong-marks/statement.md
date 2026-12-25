A telegraph clerk has a torn tape of `n` marks. He is looking for a code word of `m` marks. Every mark is a dot `.`, a dash `-`, or `?` if it cannot be read. This holds for the tape and for the word.

Lay the word on the tape at start `s`, over the places `s, ..., s+m-1`. Place `j` of the word is a **slip** if the tape mark and the word mark are both readable and are different. A `?` never makes a slip.

**Find every start with at most `2` slips, and for each of them say which places of the word are the slips.**

Write the function `nearMatches(tape, word)` (in Python and C: `near_matches`). Each result is a start and its slip places.
