#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void around(int cell, int n, int m, int* out) {
    int r = cell / m, c = cell % m;
    out[0] = r > 0 ? cell - m : -1;
    out[1] = r < n - 1 ? cell + m : -1;
    out[2] = c > 0 ? cell - 1 : -1;
    out[3] = c < m - 1 ? cell + 1 : -1;
}

/* grid holds the n rows one after another (n*m characters). Returns the fewest cells to fill. */
int min_fill(int n, int m, const char* grid) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
