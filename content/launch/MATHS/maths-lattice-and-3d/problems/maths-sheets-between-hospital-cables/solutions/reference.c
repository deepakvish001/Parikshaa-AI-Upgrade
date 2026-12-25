#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long plane(long long p, long long q, long long r) {
    r = ((r % MOD) + MOD) % MOD;
    return ((p % MOD) * (q % MOD) % MOD - r * r % MOD + MOD) % MOD;
}

/* Cable i ends at (x[i], y[i], z[i]). Return the sum of squared areas over pairs, modulo 10^9 + 7. */
long long sheet_total(const int* x, const int* y, const int* z, int n) {
    long long xx = 0, yy = 0, zz = 0, xy = 0, xz = 0, yz = 0;
    for (int i = 0; i < n; i++) {
        long long a = x[i], b = y[i], c = z[i];
        xx += a * a, yy += b * b, zz += c * c;
        xy += a * b, xz += a * c, yz += b * c;
    }
    return (plane(xx, yy, xy) + plane(xx, zz, xz) + plane(yy, zz, yz)) % MOD;
}

int main(void) {
    static int x[40000], y[40000], z[40000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &x[i], &y[i], &z[i]);
    printf("%lld\n", sheet_total(x, y, z, n));
    return 0;
}
