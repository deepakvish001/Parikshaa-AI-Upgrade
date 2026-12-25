#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long want, change;
} Job;

static int by_want(const void* a, const void* b) {
    const Job* x = a;
    const Job* y = b;
    return x->want < y->want ? -1 : x->want > y->want;
}

static int by_left(const void* a, const void* b) {
    const Job* x = a;
    const Job* y = b;
    long long p = x->want + x->change, q = y->want + y->change;
    return p > q ? -1 : p < q;
}

/* Arrays are indexed 1..n; par and eat are used from 2. Return the smallest starting load. */
long long smallest_start(int n, const int* gift, const int* par, const int* eat) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
