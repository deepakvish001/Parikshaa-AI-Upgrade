#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long mergeable_pairs(int n, int k, const int* units, const int* supplier) {
    int* seen = (int*)calloc(k, sizeof(int));
    long long total = 0;
    for (int s = 1; s <= 100; s++) {
        for (int i = 0; i < n; i++)
            if (supplier[i] == s) total += seen[(k - units[i] % k) % k];
        for (int i = 0; i < n; i++)
            if (supplier[i] == s) seen[units[i] % k]++;
    }
    free(seen);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* units = (int*)malloc(n * sizeof(int));
    int* supplier = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &units[i]);
    for (int i = 0; i < n; i++) scanf("%d", &supplier[i]);
    printf("%lld\n", mergeable_pairs(n, k, units, supplier));
    free(units);
    free(supplier);
    return 0;
}
