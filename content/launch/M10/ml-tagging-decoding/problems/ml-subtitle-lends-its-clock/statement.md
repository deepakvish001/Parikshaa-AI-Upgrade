A village drama club has filmed its play and has the written **script**. A speech model has listened to the film: it gives a list of **heard** words, some wrong, each with its start and end time in seconds. The script has the right words but no times. Give every script word a time for the subtitles.

**Step 1: align.** Let $D(i, j)$ be the smallest cost of matching the first $i$ script words with the first $j$ heard words. A pair of equal words costs 0, a pair of different words costs 1, a script word left alone costs 1, a heard word left alone costs 1. So $D(i, 0) = i$ and $D(0, j) = j$.

**Step 2: walk back** from $(m, n)$ to $(0, 0)$. At $(i, j)$ take the **first** of these moves that explains $D(i, j)$:

1. **pair** script word $i$ with heard word $j$: $D(i, j) = D(i-1, j-1) + 0$ or $+ 1$ (0 if the words are equal); go to $(i-1, j-1)$;
2. script word $i$ stays **alone**: $D(i, j) = D(i-1, j) + 1$; go to $(i-1, j)$;
3. heard word $j$ stays alone: go to $(i, j-1)$.

**Step 3: times.** A paired script word takes the start and end of its partner, even if the two words differ. Script words left alone, `k` of them in a row, share the gap around them in `k` equal parts, in order. The gap runs from the end time of the partner of the nearest paired script word before them (0 if there is none) to the start time of the partner of the nearest paired script word after them (`total`, the length of the film, if there is none).

**Write `lend_clock(script, heard, start, end, total)`.** The first two are lists of strings of lengths `m` and `n`, `start` and `end` are float arrays of length `n`. Return $D(m, n)$ and two float arrays of length `m`: the start and the end of every script word. Do not change the inputs.

The program around your function reads the cases and prints the results.
