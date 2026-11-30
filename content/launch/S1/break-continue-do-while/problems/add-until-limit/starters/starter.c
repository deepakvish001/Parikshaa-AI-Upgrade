#include <stdio.h>

int main(void) {
    long long L;
    int n;
    if (scanf("%lld %d", &L, &n) != 2) return 0;   /* L and n are already read; read each size inside your loop with scanf */

    /* yahan likho: count = 0, total = 0 (64-bit); for each video read x; if total + x > L, break; else add x to total and 1 to count; print count and total */

    return 0;
}
