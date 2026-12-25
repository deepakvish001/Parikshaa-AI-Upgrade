#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* up, int x) {
    while (up[x] != x) x = up[x] = up[up[x]];
    return x;
}

/* Fill start, first and ids; round r uses ids[first[r] .. first[r+1]-1]. Return the number of rounds. */
int night_rounds(int n, int m, const int* u, const int* v, const char* colour, int* start, int* first, int* ids) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
