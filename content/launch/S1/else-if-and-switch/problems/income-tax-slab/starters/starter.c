#include <stdio.h>

int main(void) {
    long long x;
    if (scanf("%lld", &x) != 1) return 0;   /* the yearly income in rupees is already read (it can pass 2^31 - 1) */

    /* yahan likho: use an else-if ladder from the top slab down, then print the total tax */

    return 0;
}
