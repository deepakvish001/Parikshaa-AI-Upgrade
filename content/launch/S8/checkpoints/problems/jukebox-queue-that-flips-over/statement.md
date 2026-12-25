A party jukebox keeps a queue of song numbers. It starts empty and gets `q` commands:

- `ADD x`: song `x` joins at the **back** of the queue.
- `NEXT x`: song `x` joins at the **front**, so it plays before the others.
- `FLIP`: the whole queue is **reversed**. The last song becomes the first.
- `PLAY`: the front song is removed and its number is reported. If the queue is empty, `-1` is reported.

**Carry out the commands in order. Report the answer of every `PLAY`, and at the end the number of songs still in the queue.**

Write the function `jukebox(commands)` that returns the reports in order, with the final count as the last item.
