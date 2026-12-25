#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static unsigned long long weight(int code) {
    unsigned long long z = (unsigned long long)code * 0x9E3779B97F4A7C15ULL + 0x632BE59BD9B4E019ULL;
    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
    z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
    return z ^ (z >> 31);
}

static int by_value(const void* x, const void* y) {
    unsigned long long a = *(const unsigned long long*)x, b = *(const unsigned long long*)y;
    return (a > b) - (a < b);
}

/* Return the number of stretches where both lists hold the same codes the same number of times. */
long long matching_stretches(int n, const int* ordered, const int* given) {
    unsigned long long* prefix = (unsigned long long*)calloc(n + 1, sizeof(unsigned long long));
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + weight(given[i]) - weight(ordered[i]);
    qsort(prefix, n + 1, sizeof(unsigned long long), by_value);
    long long total = 0, same = 0;
    for (int i = 1; i <= n; i++) {
        same = prefix[i] == prefix[i - 1] ? same + 1 : 0;
        total += same;
    }
    free(prefix);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* ordered = (int*)malloc(n * sizeof(int));
    int* given = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &ordered[i]);
    for (int i = 0; i < n; i++) scanf("%d", &given[i]);
    printf("%lld\n", matching_stretches(n, ordered, given));
    return 0;
}
