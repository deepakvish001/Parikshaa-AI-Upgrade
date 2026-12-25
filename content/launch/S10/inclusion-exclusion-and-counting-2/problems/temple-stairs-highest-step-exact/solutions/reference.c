#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long row[1000005], inverse[1000005];

static long long take(long long n, long long start, long long period) {
    long long value = 0;
    for (long long j = (start % period + period) % period; j <= n; j += period) value += row[j];
    return value % MOD;
}

static long long capped(int n, int a, int b, int top) {
    if (a > top || b > top) return 0;
    return take(n, (n + b - a) / 2, top + 2) - take(n, (n + (long long)a + b + 2) / 2, top + 2);
}

long long count_climbs(int n, int a, int b, int h) {
    if (a > h || b > h || ((n + b - a) & 1)) return 0;
    inverse[1] = 1;
    row[0] = 1;
    for (int i = 2; i <= n; i++) inverse[i] = MOD - MOD / i * inverse[MOD % i] % MOD;
    for (int j = 1; j <= n; j++) row[j] = row[j - 1] * (n - j + 1) % MOD * inverse[j] % MOD;
    return ((capped(n, a, b, h) - capped(n, a, b, h - 1)) % MOD + MOD) % MOD;
}

int main(void) {
    int n, a, b, h;
    if (scanf("%d %d %d %d", &n, &a, &b, &h) != 4) return 0;
    printf("%lld\n", count_climbs(n, a, b, h));
    return 0;
}
