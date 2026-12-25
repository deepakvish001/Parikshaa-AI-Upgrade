#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_match(int d, int n, const int* a, int m, const int* b) {
    static long long row[1501];
    for (int i = 0; i < n; i++) {
        long long diag = 0;
        for (int j = 1; j <= m; j++) {
            long long above = row[j];
            long long now = above > row[j - 1] ? above : row[j - 1];
            int g = abs(a[i] - b[j - 1]);
            if (g <= d && diag + d + 1 - g > now) now = diag + d + 1 - g;
            row[j] = now;
            diag = above;
        }
    }
    return row[m];
}

int main(void) {
    int n, m, d;
    static int a[1500], b[1500];
    if (scanf("%d %d %d", &n, &m, &d) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    printf("%lld\n", best_match(d, n, a, m, b));
    return 0;
}
