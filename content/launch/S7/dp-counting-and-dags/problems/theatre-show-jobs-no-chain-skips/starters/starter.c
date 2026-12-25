#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long* g_start;

static int by_start(const void* x, const void* y) {
    long long p = g_start[*(const int*)x], q = g_start[*(const int*)y];
    return p < q ? -1 : p > q;
}

static int by_number(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* job i takes d[i - 1] days; b[j] waits for a[j]. Writes the jobs on every longest chain and returns how many. */
int must_jobs(int n, const int* d, int m, const int* a, const int* b, int* found) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
