#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n * (size_t)m);   /* a[i * m + j] */
    for (long long k = 0; k < (long long)n * m; k++) scanf("%lld", &a[k]);
    long long *col = malloc(sizeof(long long) * (size_t)m);
    long long best = LLONG_MIN;   /* never start at 0: every block may lose money */
    for (int top = 0; top < n; top++) {
        for (int j = 0; j < m; j++) col[j] = 0;
        for (int bot = top; bot < n; bot++) {
            const long long *row = a + (size_t)bot * m;
            long long cur = 0;
            for (int j = 0; j < m; j++) {
                col[j] += row[j];                       /* column total of rows top..bot */
                cur = (cur > 0) ? cur + col[j] : col[j];   /* Kadane: extend or start fresh */
                if (cur > best) best = cur;
            }
        }
    }
    printf("%lld\n", best);
    free(col);
    free(a);
    return 0;
}
