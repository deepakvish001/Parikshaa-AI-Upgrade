A farm has two grain bins, one for wheat and one for rice. Grain is poured into a bin or taken out of it, many times in a day.

**Write the function `void changeBin(int *bin, int kg)`.** `bin` holds the address of one bin's weight. Add `kg` to that weight. A negative `kg` means grain is taken out. A bin can never hold less than `0`: if more is asked than it has, it becomes `0`.

The program around the function is written for you. It calls `changeBin(&wheat, kg)` or `changeBin(&rice, kg)` and then prints both bins.
