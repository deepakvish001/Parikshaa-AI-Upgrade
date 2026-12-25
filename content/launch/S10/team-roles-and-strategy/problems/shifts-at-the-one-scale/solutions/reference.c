#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[p][i]: minutes of member p for lot i+1. Returns the smallest total, or -1. */
long long cheapest_shifts(int n, int* const t[3], int k, int h) {
    const long long big = 1000000000000000LL;
    if (k > n) return -1;
    long long* total[3];
    long long* end[3];
    for (int p = 0; p < 3; p++) {
        total[p] = malloc((n + 1) * sizeof(long long));
        end[p] = malloc((n + 1) * sizeof(long long));
        total[p][0] = 0;
        for (int i = 0; i < n; i++) total[p][i + 1] = total[p][i] + t[p][i];
        for (int i = 0; i <= n; i++) end[p][i] = big;
    }
    for (int i = k; i <= n; i++) {
        int j = i - k;
        for (int p = 0; p < 3; p++) {
            long long fresh = total[p][i] - total[p][j];
            if (j > 0) {
                long long a = end[(p + 1) % 3][j], b = end[(p + 2) % 3][j];
                fresh += h + (a < b ? a : b);
            }
            long long grown = end[p][i - 1] + t[p][i - 1];
            end[p][i] = grown < fresh ? grown : fresh;
        }
    }
    long long best = end[0][n];
    if (end[1][n] < best) best = end[1][n];
    if (end[2][n] < best) best = end[2][n];
    for (int p = 0; p < 3; p++) {
        free(total[p]);
        free(end[p]);
    }
    return best < big ? best : -1;
}

int main(void) {
    int n, k, h;
    if (scanf("%d %d %d", &n, &k, &h) != 3) return 0;
    int* t[3];
    for (int p = 0; p < 3; p++) {
        t[p] = malloc(n * sizeof(int));
        for (int i = 0; i < n; i++) scanf("%d", &t[p][i]);
    }
    printf("%lld\n", cheapest_shifts(n, t, k, h));
    return 0;
}
