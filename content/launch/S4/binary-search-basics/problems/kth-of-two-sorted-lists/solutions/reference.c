#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long *A = malloc(sizeof(long long) * (size_t)n);
    long long *B = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < n; i++) scanf("%lld", &A[i]);
    for (int i = 0; i < m; i++) scanf("%lld", &B[i]);
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        int a, b, k;
        scanf("%d %d %d", &a, &b, &k);
        /* first true: smallest i in [max(0, k - b), min(a, k)] with B[k - i - 1] <= A[i] */
        int top = a < k ? a : k;
        int lo = k - b > 0 ? k - b : 0, hi = top - 1, best = top;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int j = k - mid;
            if (B[j - 1] <= A[mid]) { best = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        int i = best, j = k - i;
        long long ans = 0;
        if (i > 0) ans = A[i - 1];
        if (j > 0 && B[j - 1] > ans) ans = B[j - 1];
        len += (size_t)sprintf(out + len, "%lld\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(A);
    free(B);
    return 0;
}
