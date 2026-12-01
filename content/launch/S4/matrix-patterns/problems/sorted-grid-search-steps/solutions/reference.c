#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* n * m <= 10^5, so one flat array: cell (r, c) is a[r * m + c], 0-based. */
    long long *a = malloc(sizeof(long long) * (size_t)n * m);
    for (long i = 0; i < (long)n * m; i++) scanf("%lld", &a[i]);
    int q;
    scanf("%d", &q);
    while (q--) {
        long long x;
        scanf("%lld", &x);
        int r = 0, c = m - 1;
        while (r < n && c >= 0) {
            long long v = a[(long)r * m + c];
            if (v == x) break;
            if (v > x) c--;
            else r++;
        }
        if (r < n && c >= 0) printf("%d %d\n", r + 1, c + 1);
        else printf("NOT FOUND\n");
    }
    free(a);
    return 0;
}
