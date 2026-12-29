**Write the function `walk_back(belt, l, r, k)`** that returns the codes at positions `r`, `r - k`, `r - 2k`, ..., never below position `l`, in that order, as a **view** of `belt` (a 1-D `int64` array). Positions are numbered from 1, and `belt[i]` is the code of the parcel at position `i`.

Your function must not change any value. After the call, the program prints the picked codes, then adds `1000` to every element of your view and prints the whole `belt`. If your result does not share memory with `belt`, it prints `copy` instead.
