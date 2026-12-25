#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns a malloc'd array of n + 1 counts, for 0..n. */
int* lit_lamps(int n) {
    /* TODO: your code here */
    return (int*)calloc(n + 1, sizeof(int));
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
