#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int lots;
    long long pen;
} Row;

static int by_row(const void* x, const void* y) {
    const Row* a = x;
    const Row* b = y;
    if (a->lots != b->lots) return a->lots > b->lots ? -1 : 1;
    return (a->pen > b->pen) - (a->pen < b->pen);
}

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* Writes into answer, for each target rank, the fewest further lots needed, or -1. */
void lots_needed(int s, long long p, long long t, long long e, int n, int* d, int m, const int* solved, const long long* pen, int q, const int* targets, int* answer) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) answer[i] = -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
