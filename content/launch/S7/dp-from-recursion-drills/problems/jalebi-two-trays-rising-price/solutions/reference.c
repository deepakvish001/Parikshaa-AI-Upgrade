#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_earning(int n, const int* a, int m, const int* b) {
    long long* row = (long long*)calloc(m + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            long long best = 0;
            if (i > 0) best = row[j] + (long long)(i + j) * a[i - 1];
            if (j > 0) {
                long long other = row[j - 1] + (long long)(i + j) * b[j - 1];
                if (other > best) best = other;
            }
            row[j] = best;
        }
    }
    long long answer = row[m];
    free(row);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(sizeof(int) * n);
    int* b = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < m; j++) scanf("%d", &b[j]);
    printf("%lld\n", best_earning(n, a, m, b));
    free(a);
    free(b);
    return 0;
}
