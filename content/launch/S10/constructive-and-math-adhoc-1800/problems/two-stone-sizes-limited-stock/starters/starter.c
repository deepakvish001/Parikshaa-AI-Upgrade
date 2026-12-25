#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long mod(long long x, long long m) { return (x % m + m) % m; }

static long long floor_div(long long x, long long m) { return (x - mod(x, m)) / m; }

static long long inverse(long long x, long long m) {
    /* TODO: your helper */
    return 0;
}

void stones_needed(long long a, long long b, long long p, long long s, const long long* loads, int n, long long* out) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) out[i] = -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
