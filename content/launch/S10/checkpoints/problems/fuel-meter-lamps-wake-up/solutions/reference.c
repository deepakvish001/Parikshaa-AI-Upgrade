#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int BEFORE[11] = {0, 0, 4, 5, 6, 8, 9, 10, 14, 14, 15};

static long long upto(long long n) {
    long long total = 0;
    for (long long power = 1; power <= n; power *= 10) {
        long long moves = n / power;
        total += moves / 10 * BEFORE[10] + BEFORE[moves % 10];
        if (power > n / 10) break;
    }
    return total;
}

long long lamps_lit(long long L, long long R) {
    return upto(R) - upto(L);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long L, R;
        if (scanf("%lld %lld", &L, &R) != 2) return 0;
        printf("%lld\n", lamps_lit(L, R));
    }
    return 0;
}
