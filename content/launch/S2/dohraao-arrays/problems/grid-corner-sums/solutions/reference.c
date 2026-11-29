#include <stdio.h>

static long long cells[200000];

/* Add up the corner cells of the n x m grid stored row by row in g, each corner cell once. */
long long corner_sum(const long long *g, int n, int m) {
    int rows[2] = {0, n - 1}, cols[2] = {0, m - 1};
    int nr = (n == 1) ? 1 : 2, nc = (m == 1) ? 1 : 2;
    long long total = 0;
    for (int i = 0; i < nr; i++)
        for (int j = 0; j < nc; j++) total += g[(long long)rows[i] * m + cols[j]];
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m;
        scanf("%d %d", &n, &m);
        for (int k = 0; k < n * m; k++) scanf("%lld", &cells[k]);
        printf("%lld\n", corner_sum(cells, n, m));
    }
    return 0;
}
