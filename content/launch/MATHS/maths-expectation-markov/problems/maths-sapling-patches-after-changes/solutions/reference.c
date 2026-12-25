#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// p holds n percents; change k is (at[k], to[k]) with at[k] from 1. Fill out[0..q].
void patch_forecast(int n, const int* p, int q, const int* at, const int* to, long long* out) {
    long long* a = calloc(n + 2, sizeof(long long));
    for (int i = 1; i <= n; i++) a[i] = p[i - 1];
    long long total = 0;
    for (int i = 1; i <= n; i++) total += a[i] * (100 - a[i - 1]);
    out[0] = total;
    for (int k = 0; k < q; k++) {
        int i = at[k];
        long long before = a[i] * (100 - a[i - 1]) + (i < n ? a[i + 1] * (100 - a[i]) : 0);
        a[i] = to[k];
        long long after = a[i] * (100 - a[i - 1]) + (i < n ? a[i + 1] * (100 - a[i]) : 0);
        total += after - before;
        out[k + 1] = total;
    }
    free(a);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int* at = malloc((q + 1) * sizeof(int));
    int* to = malloc((q + 1) * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &at[k], &to[k]);
    long long* out = calloc(q + 1, sizeof(long long));
    patch_forecast(n, p, q, at, to, out);
    for (int k = 0; k <= q; k++) printf("%s%lld", k ? " " : "", out[k]);
    printf("\n");
    free(p);
    free(at);
    free(to);
    free(out);
    return 0;
}
