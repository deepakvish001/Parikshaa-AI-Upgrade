#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int r;
    int* colour;
    int* beads;
} Bangle;


/* k[i] is the bunch size of colour i (from 1). Writes the m answers. */
void same_bangle(const int* k, int m, const Bangle* bangles, int* answer) {
    /* TODO: your code here */
    for (int i = 0; i < m; i++) answer[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
