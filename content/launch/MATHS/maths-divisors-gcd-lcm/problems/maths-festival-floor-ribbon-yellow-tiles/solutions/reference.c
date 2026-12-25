#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of yellow tiles the ribbon crosses on an n by m floor. */
long long yellow_tiles(long long n, long long m) {
    long long x = n, y = m;
    while (y) {
        long long r = x % y;
        x = y; y = r;
    }
    long long total = n / x + m / x;
    if (total % 2 == 0) return x * total / 2;
    return x * (total - 1) / 2;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, m;
        if (scanf("%lld %lld", &n, &m) != 2) return 0;
        printf("%lld\n", yellow_tiles(n, m));
    }
    return 0;
}
