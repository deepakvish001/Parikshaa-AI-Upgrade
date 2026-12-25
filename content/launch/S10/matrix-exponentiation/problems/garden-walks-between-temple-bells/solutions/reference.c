#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
typedef struct { int n; long long a[50][50]; } Mat;

static void times(const Mat* x, const Mat* y, Mat* out) {
    static Mat z;
    memset(&z, 0, sizeof(z));
    z.n = x->n;
    for (int i = 0; i < z.n; i++)
        for (int k = 0; k < z.n; k++) {
            if (!x->a[i][k]) continue;
            for (int j = 0; j < z.n; j++) z.a[i][j] = (z.a[i][j] + x->a[i][k] * y->a[k][j]) % MOD;
        }
    *out = z;
}

static void power(const Mat* from, long long e, Mat* result) {
    static Mat base;
    base = *from;
    memset(result, 0, sizeof(*result));
    result->n = base.n;
    for (int i = 0; i < base.n; i++) result->a[i][i] = 1;
    for (; e > 0; e >>= 1) {
        if (e & 1) times(result, &base, result);
        times(&base, &base, &base);
    }
}

/* paths is e*3: u v w, beds numbered from 1. */
long long bell_walks(int k, int e, const int* paths, long long n, long long m) {
    static Mat step, one, tail, period, rest, all;
    step.n = 5 * k;
    for (int i = 0; i < e; i++)
        step.a[paths[3 * i] - 1][(paths[3 * i + 2] - 1) * k + paths[3 * i + 1] - 1] += 1;
    for (int i = k; i < 5 * k; i++) step.a[i][i - k] = 1;
    power(&step, m, &one);
    power(&step, n % m, &tail);
    one.n = k;
    tail.n = k;
    period = one;
    rest = tail;
    power(&period, n / m, &all);
    times(&all, &rest, &all);
    return all.a[0][k - 1];
}

int main(void) {
    int k, e;
    long long n, m;
    if (scanf("%d %d %lld %lld", &k, &e, &n, &m) != 4) return 0;
    int paths[1500];
    for (int i = 0; i < 3 * e; i++) scanf("%d", &paths[i]);
    printf("%lld\n", bell_walks(k, e, paths, n, m));
    return 0;
}
