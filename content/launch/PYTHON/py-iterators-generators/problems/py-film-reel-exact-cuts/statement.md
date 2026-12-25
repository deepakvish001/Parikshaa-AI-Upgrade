On a film set the frames of a scene come out of one generator, `reel`. Each frame can be taken **only once**, so a frame that is pulled and thrown away is lost.

**Write two functions.**

- `cut(reel, k)` returns a list of the next `k` frames, or fewer if the reel ends. It must pull **exactly** the frames it returns, never one more.
- `seek(reel, x)` pulls frames until it has pulled a frame equal to `x`, and returns `True`. If the reel ends first, it returns `False`.

The program around them is written for you. It counts the frames pulled so far and runs these commands on the same reel:

- `cut k`: prints the number of frames in the list, their sum, and the pulled count.
- `seek x`: prints `yes` or `no`, and the pulled count.
- `rest`: the program itself takes all frames that are left, and prints how many there were and the pulled count.
