#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_earning(const int* weights, int n) {
    static long long money[100001];
    for (int i = 0; i < n; i++) money[weights[i]] += weights[i];
    long long before = 0, last = 0;
    for (int w = 1; w <= 100000; w++) {
        long long now = before + money[w] > last ? before + money[w] : last;
        before = last;
        last = now;
    }
    return last;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* weights = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &weights[i]);
    printf("%lld\n", best_earning(weights, n));
    free(weights);
    return 0;
}
