#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_earning(const int* weights, int n, int d) {
    static long long money[100001], best[100001];
    for (int i = 0; i < n; i++) money[weights[i]] += weights[i];
    for (int w = 1; w <= 100000; w++) {
        long long before = w > d ? best[w - d - 1] : 0;
        best[w] = before + money[w] > best[w - 1] ? before + money[w] : best[w - 1];
    }
    return best[100000];
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* weights = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &weights[i]);
    printf("%lld\n", best_earning(weights, n, d));
    free(weights);
    return 0;
}
