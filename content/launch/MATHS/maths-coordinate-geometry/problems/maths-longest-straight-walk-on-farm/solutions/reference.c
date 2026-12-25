#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes steps, dx, dy of the longest straight stretch into out. */
void longest_straight(int n, const long long* x, const long long* y, long long* out) {
    long long best = 0, run = 0, lx = 0, ly = 0;
    for (int i = 1; i < n; i++) {
        long long dx = x[i] - x[i - 1], dy = y[i] - y[i - 1];
        long long a = llabs(dx), b = llabs(dy);
        while (b) {
            long long t = a % b;
            a = b;
            b = t;
        }
        dx /= a;
        dy /= a;
        run = (dx == lx && dy == ly) ? run + 1 : 1;
        lx = dx;
        ly = dy;
        if (run > best) {
            best = run;
            out[0] = run;
            out[1] = dx;
            out[2] = dy;
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    long long r[3];
    longest_straight(n, x, y, r);
    printf("%lld %lld %lld\n", r[0], r[1], r[2]);
    free(x);
    free(y);
    return 0;
}
