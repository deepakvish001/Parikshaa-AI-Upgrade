#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    unsigned long long total;
    int at;
} Mark;

static int by_total(const void* x, const void* y) {
    const Mark* p = x;
    const Mark* q = y;
    if (p->total != q->total) return p->total < q->total ? -1 : 1;
    return p->at - q->at;
}

/* Returns the count of matching stretches and writes the longest length. */
long long agreeing_stretches(int n, const int* a, const int* b, int* longest) {
    /* TODO: your code here */
    *longest = 0;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
