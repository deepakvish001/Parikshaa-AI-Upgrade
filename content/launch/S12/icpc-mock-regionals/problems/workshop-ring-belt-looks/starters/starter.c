#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long start_at = 0, direction = 1, size_n;

static int where(long long s) {
    return (int)(((start_at + direction * s) % size_n + size_n) % size_n);
}

/* commands holds triples kind, x, y. Writes the looks into seen (returns their count) and the final belt. */
int run_belt(int n, int* belt, int q, const int* commands, int* seen, int* final_belt) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) final_belt[i] = belt[i];
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
