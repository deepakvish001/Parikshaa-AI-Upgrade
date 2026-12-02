#include <stdio.h>

static const long long MOD = 1000000007LL;

/* z = x * y mod MOD for 2 x 2 matrices; each entry is a sum of 2 products below MOD^2: below 2.1 * 10^18. */
static void mul(long long x[2][2], long long y[2][2], long long z[2][2]) {
    long long t[2][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            t[i][j] = (x[i][0] * y[0][j] + x[i][1] * y[1][j]) % MOD;
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++) z[i][j] = t[i][j];
}

static long long fib(long long n) {
    long long r[2][2] = {{1, 0}, {0, 1}};
    long long b[2][2] = {{1, 1}, {1, 0}};
    while (n > 0) {
        if (n & 1) mul(r, b, r);
        mul(b, b, b);
        n >>= 1;
    }
    return r[0][1];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long x;
        scanf("%lld", &x);
        printf("%lld\n", fib(x));
    }
    return 0;
}
