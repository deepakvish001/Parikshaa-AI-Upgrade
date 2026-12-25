#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1000000007LL

/* Writes x and y modulo P, or -1 to both. */
void farm_plots(long long D, long long s, long long k, long long* outX, long long* outY) {
    long long a0 = 1;
    while ((a0 + 1) * (a0 + 1) <= D) a0++;
    *outX = -1;
    *outY = -1;
    if (a0 * a0 == D) return;
    long long m = 0, d = 1, a = a0;
    long long oldX = 1, x1 = a0, oldY = 0, y1 = 1, r = 0;
    while (1) {
        m = d * a - m;
        d = (D - m * m) / d;
        a = (a0 + m) / d;
        r++;
        if (a == 2 * a0) break;
        long long nx = (a * x1 + oldX) % P, ny = (a * y1 + oldY) % P;
        oldX = x1; x1 = nx;
        oldY = y1; y1 = ny;
    }
    long long e;
    if (s == -1) {
        if (r % 2 == 0) return;
        e = 2 * k - 1;
    } else {
        e = r % 2 ? 2 * k : k;
    }
    long long x = 1, y = 0;
    while (e) {
        if (e & 1) {
            long long nx = (x * x1 + D % P * y % P * y1) % P;
            y = (x * y1 + y * x1) % P;
            x = nx;
        }
        long long nx = (x1 * x1 + D % P * y1 % P * y1) % P;
        y1 = 2 * x1 * y1 % P;
        x1 = nx;
        e >>= 1;
    }
    *outX = x;
    *outY = y;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long D, s, k, x, y;
        if (scanf("%lld %lld %lld", &D, &s, &k) != 3) return 0;
        farm_plots(D, s, k, &x, &y);
        if (x < 0) printf("-1\n");
        else printf("%lld %lld\n", x, y);
    }
    return 0;
}
