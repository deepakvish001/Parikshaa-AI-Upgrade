#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m;
        scanf("%d %d", &n, &m);
        long long *a = malloc(sizeof(long long) * (size_t)n * m);
        for (int i = 0; i < n * m; i++) scanf("%lld", &a[i]);
        /* slash[i + j] and back[i - j + m - 1]: the totals of the 2 slanting lines, cleared by calloc. */
        long long *slash = calloc((size_t)(n + m - 1), sizeof(long long));
        long long *back = calloc((size_t)(n + m - 1), sizeof(long long));
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                slash[i + j] += a[i * m + j];
                back[i - j + m - 1] += a[i * m + j];
            }
        long long best = -1;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                long long seen = slash[i + j] + back[i - j + m - 1] - a[i * m + j];
                if (seen > best) best = seen;
            }
        printf("%lld\n", best);
        free(a);
        free(slash);
        free(back);
    }
    return 0;
}
