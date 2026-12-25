#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long grundy_of(long long x) {
    while (x & 1) x >>= 1;
    return x >> 1;
}
/* Returns the number of winning first moves. */
long long winning_moves(int n, const long long* a) {
    long long total = 0;
    for (int i = 0; i < n; i++) total ^= grundy_of(a[i]);
    long long wins = 0;
    for (int i = 0; i < n; i++) {
        long long step = 2 * (grundy_of(a[i]) ^ total) + 1;
        long long low = a[i] - a[i] / 2 + 1;
        while (step < low) step *= 2;
        wins += step <= a[i];
    }
    return wins;
}

int main(void) {
    int n;
    static long long a[45005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", winning_moves(n, a));
    return 0;
}
