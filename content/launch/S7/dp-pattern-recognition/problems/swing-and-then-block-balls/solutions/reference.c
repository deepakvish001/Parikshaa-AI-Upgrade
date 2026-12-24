#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long max_runs(int n, const int* runs, const int* rest) {
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        int after = i + rest[i] + 1;
        if (after > n) after = n;
        long long swing = runs[i] + best[after];
        best[i] = swing > best[i + 1] ? swing : best[i + 1];
    }
    long long total = best[0];
    free(best);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* runs = (int*)malloc(n * sizeof(int));
    int* rest = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &runs[i]);
    for (int i = 0; i < n; i++) scanf("%d", &rest[i]);
    printf("%lld\n", max_runs(n, runs, rest));
    return 0;
}
