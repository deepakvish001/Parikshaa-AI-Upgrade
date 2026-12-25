#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long larger(long long x, long long y) { return x > y ? x : y; }

/* Track i joins u[i] and v[i]; a[i] for one end, b[i] for two. answer[k] must get the result for k = 0..n. */
void terminal_earnings(int n, const int* u, const int* v, const int* a, const int* b, long long* answer) {
    /* TODO: your code here */
    for (int k = 0; k <= n; k++) answer[k] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
