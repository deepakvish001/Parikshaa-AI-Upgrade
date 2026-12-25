At a post office, `belt[i]` is the code of the parcel at position `i` of the belt (positions are numbered from 1). The postmaster walks **backwards** from position `r`: he picks positions `r`, `r - k`, `r - 2k`, ... and never goes below position `l`.

**Write the function `walk_back(belt, l, r, k)`** that returns the codes at these positions, in the order he visits them, as a **view** of `belt` (a 1-D `int64` array).

Your function must not change any value. After the call, the program prints the picked codes, then adds `1000` to every element of your view and prints the whole `belt`. If your result does not share memory with `belt`, it prints `copy` instead.
