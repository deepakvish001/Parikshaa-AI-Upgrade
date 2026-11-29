#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the old gate code is already read */

    /* yahan likho: try m = n + 1, n + 2, ...; for each m set isPrime = 1, try d = 2, 3, ... while d * d <= m and break at the first divisor; break the outer loop at the first prime m; print m */

    return 0;
}
