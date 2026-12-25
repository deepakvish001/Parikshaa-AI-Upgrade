#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long a, b; } Key;
static int by_key(const void* p, const void* q) { const Key* x = p; const Key* y = q; if (x->a != y->a) return x->a < y->a ? -1 : 1; return x->b < y->b ? -1 : x->b > y->b; }

long long wanted_stretches(const char* s, int n, long long x, long long y, long long z) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
