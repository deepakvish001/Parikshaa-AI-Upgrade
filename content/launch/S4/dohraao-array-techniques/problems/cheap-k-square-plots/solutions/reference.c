#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, k;
    long long S;
    if (scanf("%d %d %d %lld", &n, &m, &k, &S) != 4) return 0;
    int w = m + 1;
    /* P[i * w + j] = the rent of rows 1..i and columns 1..j; row 0 and column 0 stay 0 */
    long long *P = calloc((size_t)(n + 1) * (size_t)w, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long run = 0;
        for (int j = 1; j <= m; j++) {
            long long x;
            scanf("%lld", &x);
            run += x;
            P[i * w + j] = P[(i - 1) * w + j] + run;
        }
    }
    long long count = 0;
    for (int r = 1; r <= n - k + 1; r++) {
        for (int c = 1; c <= m - k + 1; c++) {
            int r2 = r + k - 1, c2 = c + k - 1;
            long long total = P[r2 * w + c2] - P[(r - 1) * w + c2] - P[r2 * w + c - 1] + P[(r - 1) * w + c - 1];
            if (total <= S) count++;
        }
    }
    printf("%lld\n", count);
    free(P);
    return 0;
}
