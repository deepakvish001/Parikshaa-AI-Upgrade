#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* x and y are the tank coordinates in slope order. Returns the least pipe. */
long long least_pipe(int n, const int* x, const int* y) {
    long long* cost = (long long*)calloc((size_t)n * n, sizeof(long long));
    int* cut = (int*)calloc((size_t)n * n, sizeof(int));
    for (int i = 0; i < n; i++) cut[i * n + i] = i;
    for (int i = n - 2; i >= 0; i--) {
        for (int j = i + 1; j < n; j++) {
            int low = cut[i * n + j - 1];
            int high = cut[(i + 1) * n + j];
            if (high > j - 1) high = j - 1;
            long long best = 1LL << 62;
            int where = low;
            for (int k = low; k <= high; k++) {
                long long total = cost[i * n + k] + cost[(k + 1) * n + j] + (x[k + 1] - x[i]) + (y[k] - y[j]);
                if (total < best) {
                    best = total;
                    where = k;
                }
            }
            cost[i * n + j] = best;
            cut[i * n + j] = where;
        }
    }
    long long answer = cost[n - 1] + x[0] + y[n - 1];
    free(cost);
    free(cut);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", least_pipe(n, x, y));
    free(x);
    free(y);
    return 0;
}
