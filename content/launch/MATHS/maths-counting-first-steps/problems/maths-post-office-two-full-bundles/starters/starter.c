#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Writes the answer (or -1) for queries[j] into answer[j]. */
void two_bundles(int k, int* c, int q, const int* queries, long long* answer) {
    /* TODO: your code here */
    for (int j = 0; j < q; j++) answer[j] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
