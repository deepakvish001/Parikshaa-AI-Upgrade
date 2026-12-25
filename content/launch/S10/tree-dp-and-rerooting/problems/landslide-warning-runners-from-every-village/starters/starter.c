#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long value;
    int child;
} Way;

static int larger_first(const void* a, const void* b) {
    long long x = ((const Way*)a)->value, y = ((const Way*)b)->value;
    return x > y ? -1 : x < y;
}

/* par and len are indexed 1..n and used from 2. Write n times for starts 1..n to answer. */
void warning_times(int n, const int* par, const int* len, long long* answer) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
