#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long ride_cost(long long low, long long high) {
    long long left = -low > 0 ? -low : 0, right = high > 0 ? high : 0;
    return left + right + (left < right ? left : right);
}

long long shortest_ride(const long long* x, int n) {
    if (n == 1) return 0;
    long long lo1 = 1LL << 40, lo2 = 1LL << 40, hi1 = -(1LL << 40), hi2 = -(1LL << 40);
    for (int i = 0; i < n; i++) {
        long long v = x[i];
        if (v < lo1) { lo2 = lo1; lo1 = v; } else if (v < lo2) lo2 = v;
        if (v > hi1) { hi2 = hi1; hi1 = v; } else if (v > hi2) hi2 = v;
    }
    long long a = ride_cost(lo2, hi1), b = ride_cost(lo1, hi2);
    return a < b ? a : b;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    printf("%lld\n", shortest_ride(x, n));
    free(x);
    return 0;
}
