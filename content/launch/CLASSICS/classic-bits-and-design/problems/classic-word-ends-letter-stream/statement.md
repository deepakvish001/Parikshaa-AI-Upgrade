Letters arrive one at a time, and you have a list of `w` codes. **After every letter, decide whether some code of the list is equal to the last letters received so far.** The code must end at this letter and may start anywhere before it. Codes may overlap each other, and the same code may be in the list twice.

Write the function `streamHits(words, stream)` (in Python and C: `stream_hits`). It returns a string with one character for each letter of `stream`: `1` if a code ends there, else `0`. The answer for a letter may use only the letters up to it.
