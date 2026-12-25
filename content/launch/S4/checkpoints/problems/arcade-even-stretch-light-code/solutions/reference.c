#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Count the blocks of even length whose XOR is k. */
long long count_even_matches(int k, const int* a, int n) {
    int size = 1 << 17;
    int* seen = (int*)calloc(2 * size, sizeof(int));
    seen[0] = 1;
    int prefix = 0;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        prefix ^= a[i - 1];
        total += seen[(i % 2) * size + (prefix ^ k)];
        seen[(i % 2) * size + prefix]++;
    }
    free(seen);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_even_matches(k, a, n));
    free(a);
    return 0;
}
