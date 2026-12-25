#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_size(const void* a, const void* b) {
    return *(const int*)b - *(const int*)a;
}

/* Write into answer[i] the size of the smallest ruling group that has party i. */
void smallest_groups(int n, const int* seats, int* answer) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) answer[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
