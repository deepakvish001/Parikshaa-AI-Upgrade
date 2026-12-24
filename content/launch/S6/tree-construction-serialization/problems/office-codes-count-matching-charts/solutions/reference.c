#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long memo[61 * 61 * 61];

static long long ways(const int* first, const int* second, int a, int b, int size) {
    if (size == 0) return 1;
    int key = (a * 61 + b) * 61 + size;
    if (memo[key] >= 0) return memo[key];
    long long total = 0;
    for (int k = 0; k < size; k++) {
        if (second[b + k] != first[a]) continue;
        long long left = ways(first, second, a + 1, b, k);
        long long right = ways(first, second, a + 1 + k, b + k + 1, size - 1 - k);
        total = (total + left * right) % 1000000007;
    }
    memo[key] = total;
    return total;
}
/* Returns the number of charts modulo 1000000007. */
long long count_charts(int n, const int* first, const int* second) {
    for (int i = 0; i < 61 * 61 * 61; i++) memo[i] = -1;
    return ways(first, second, 0, 0, n);
}

int main(void) {
    int n, first[61], second[61];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &first[i]);
    for (int i = 0; i < n; i++) scanf("%d", &second[i]);
    printf("%lld\n", count_charts(n, first, second));
    return 0;
}
