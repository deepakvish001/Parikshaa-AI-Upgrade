A dairy farm has `n` stalls in a row, one cow in each. Each cow has a tag number. All day the farmer orders: the cows of stall `i` and stall `j` change places. Sometimes `i` and `j` are the **same** stall, and then nothing should happen.

**Write the function `void exchange(int *a, int *b)`.** It swaps the two numbers that live at the addresses `a` and `b`. The two addresses may be equal.

The program around the function is written for you. It calls `exchange(&stall[i], &stall[j])` for every order and prints the row at the end.
