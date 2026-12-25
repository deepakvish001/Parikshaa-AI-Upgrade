#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of triples and writes the smallest z (0 when there is none). */
long long unit_shares(long long p, long long q, long long* smallest) {
    long long count = 0, best = 0;
    for (long long x = q / p + 1; x <= (3 * q - 1) / p; x++) {
        long long n = p * x - q, d = q * x;
        long long y = d / n + 1 > x + 1 ? d / n + 1 : x + 1;
        for (; y <= (2 * d - 1) / n; y++) {
            long long over = n * y - d;
            if (d * y % over == 0) {
                long long z = d * y / over;
                count++;
                if (best == 0 || z < best) best = z;
            }
        }
    }
    *smallest = best;
    return count;
}

int main(void) {
    long long p, q, z;
    if (scanf("%lld %lld", &p, &q) != 2) return 0;
    long long count = unit_shares(p, q, &z);
    printf("%lld %lld\n", count, z);
    return 0;
}
