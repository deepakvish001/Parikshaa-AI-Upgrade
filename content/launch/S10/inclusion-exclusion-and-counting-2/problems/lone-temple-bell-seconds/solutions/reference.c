#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long solo_seconds(long long T, int k, const long long* period) {
    static long long common[1 << 15];
    common[0] = 1;
    long long total = 0;
    for (int mask = 1; mask < (1 << k); mask++) {
        int low = __builtin_ctz(mask);
        long long before = common[mask & (mask - 1)];
        long long a = before, b = period[low];
        while (b) {
            long long r = a % b;
            a = b;
            b = r;
        }
        long long step = before / a;
        common[mask] = step > T / period[low] ? T + 1 : step * period[low];
        long long size = __builtin_popcount(mask);
        long long weight = size % 2 == 1 ? size : -size;
        total += weight * (T / common[mask]);
    }
    return total;
}

int main(void) {
    int k;
    long long T;
    long long period[15];
    if (scanf("%d %lld", &k, &T) != 2) return 0;
    for (int i = 0; i < k; i++) scanf("%lld", &period[i]);
    printf("%lld\n", solo_seconds(T, k, period));
    return 0;
}
