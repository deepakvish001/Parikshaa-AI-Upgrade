#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int s, e; } Show;

static int by_start(const void* a, const void* b) {
    const Show* x = a;
    const Show* y = b;
    return (x->s > y->s) - (x->s < y->s);
}

/* Return the longest free stretch. */
long long longest_quiet(long long T, long long c, int n, Show* shows) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
