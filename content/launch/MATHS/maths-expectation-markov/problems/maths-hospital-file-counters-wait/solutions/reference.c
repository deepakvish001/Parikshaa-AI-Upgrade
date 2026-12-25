#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* f, s, b are indexed from 1. Writes the answer of every query (x[k], y[k]) mod 998244353 into out. */
void counter_days(int n, const int* f, const int* s, const int* b, int q, const int* x, const int* y, long long* out) {
    const long long M = 998244353;
    long long inv[101];
    inv[1] = 1;
    for (int k = 2; k <= 100; k++) inv[k] = M - (M / k) * inv[M % k] % M;
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long back = 100 - f[i] - s[i];
        long long days = (100 + back * ((total[i - 1] - total[b[i] - 1] + M) % M)) % M * inv[f[i]] % M;
        total[i] = (total[i - 1] + days) % M;
    }
    for (int k = 0; k < q; k++) out[k] = (total[y[k] - 1] - total[x[k] - 1] + M) % M;
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* f = (int*)calloc(n + 1, sizeof(int));
    int* s = (int*)calloc(n + 1, sizeof(int));
    int* b = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &f[i], &s[i], &b[i]);
    int* x = (int*)calloc(q, sizeof(int));
    int* y = (int*)calloc(q, sizeof(int));
    long long* out = (long long*)calloc(q, sizeof(long long));
    for (int k = 0; k < q; k++) scanf("%d %d", &x[k], &y[k]);
    counter_days(n, f, s, b, q, x, y, out);
    for (int k = 0; k < q; k++) printf("%lld\n", out[k]);
    free(f);
    free(s);
    free(b);
    free(x);
    free(y);
    free(out);
    return 0;
}
