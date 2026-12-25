#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest carton strength that packs everything, or -1. */
long long smallest_strength(int n, int k, int c, const int* weight) {
    if (n > (long long)k * c) return -1;
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        if (weight[i] > low) low = weight[i];
        high += weight[i];
    }
    while (low < high) {
        long long mid = (low + high) / 2, load = 0;
        int used = 1, items = 0;
        for (int i = 0; i < n; i++) {
            if (load + weight[i] > mid || items == c) { used++; load = 0; items = 0; }
            load += weight[i];
            items++;
        }
        if (used <= k) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, k, c;
    if (scanf("%d %d %d", &n, &k, &c) != 3) return 0;
    int* weight = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &weight[i]);
    printf("%lld\n", smallest_strength(n, k, c, weight));
    free(weight);
    return 0;
}
