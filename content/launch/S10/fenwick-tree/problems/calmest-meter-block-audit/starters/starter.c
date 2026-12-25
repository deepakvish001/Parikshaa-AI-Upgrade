#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* readings[0] belongs to house 1. Returns the first house and writes the count of pairs. */
int calmest_block(int n, int k, const int* readings, long long* count_of_pairs) {
    /* TODO: your code here */
    *count_of_pairs = 0;
    return 1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
