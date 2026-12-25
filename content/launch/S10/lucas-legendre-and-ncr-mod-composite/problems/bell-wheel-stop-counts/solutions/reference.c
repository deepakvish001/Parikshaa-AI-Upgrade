#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the p counts into counts. */
void stop_counts(long long n, int p, long long* counts) {
    static int small[500][500];
    for (int d = 0; d < p; d++) {
        small[d][0] = small[d][d] = 1;
        for (int j = 1; j < d; j++) small[d][j] = (small[d - 1][j - 1] + small[d - 1][j]) % p;
    }
    long long ways[500] = {0}, next_ways[500];
    ways[1] = 1;
    for (long long rest = n; rest > 0; rest /= p) {
        int d = rest % p;
        memset(next_ways, 0, sizeof(next_ways));
        for (int j = 0; j <= d; j++) {
            int c = small[d][j];
            for (int x = 1; x < p; x++) next_ways[x * c % p] += ways[x];
        }
        memcpy(ways, next_ways, sizeof(ways));
    }
    long long used = 0;
    for (int x = 1; x < p; x++) {
        counts[x] = ways[x];
        used += ways[x];
    }
    counts[0] = n + 1 - used;
}

int main(void) {
    long long n, counts[500];
    int p;
    if (scanf("%lld %d", &n, &p) != 2) return 0;
    stop_counts(n, p, counts);
    for (int x = 0; x < p; x++) printf("%lld%c", counts[x], x + 1 < p ? ' ' : '\n');
    return 0;
}
