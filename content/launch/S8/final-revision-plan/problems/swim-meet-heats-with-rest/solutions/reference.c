#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest total with at most k heats and the rest after each. */
long long best_points(const int* p, const int* r, int n, int k) {
    long long* fewer = (long long*)calloc(n + 1, sizeof(long long));
    long long* row = (long long*)calloc(n + 1, sizeof(long long));
    for (int swims = 1; swims <= k; swims++) {
        for (int i = n - 1; i >= 0; i--) {
            int next = i + r[i] + 1;
            long long swim = p[i] + fewer[next < n ? next : n];
            row[i] = swim > row[i + 1] ? swim : row[i + 1];
        }
        memcpy(fewer, row, (n + 1) * sizeof(long long));
    }
    long long best = fewer[0];
    free(fewer);
    free(row);
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &p[i], &r[i]);
    printf("%lld\n", best_points(p, r, n, k));
    free(p);
    free(r);
    return 0;
}
