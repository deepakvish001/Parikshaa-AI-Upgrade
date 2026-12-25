#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long smallest_bill(int n, const int* w) {
    long long* table = (long long*)calloc((size_t)n * n, sizeof(long long));
    for (int gap = 2; gap < n; gap++) {
        for (int i = 0; i + gap < n; i++) {
            int j = i + gap;
            long long side = 1LL * w[i] * w[j];
            long long best = -1;
            for (int k = i + 1; k < j; k++) {
                long long total = table[i * n + k] + table[k * n + j] + side * w[k];
                if (best < 0 || total < best) best = total;
            }
            table[i * n + j] = best;
        }
    }
    long long answer = table[n - 1];
    free(table);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", smallest_bill(n, w));
    free(w);
    return 0;
}
