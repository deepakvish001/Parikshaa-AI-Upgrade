#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the side of the cube is already read (long long: n * n * n can pass 2^31 - 1) */

    /* yahan likho: multiply n * n * n and print it with %lld (no pow) */

    return 0;
}
