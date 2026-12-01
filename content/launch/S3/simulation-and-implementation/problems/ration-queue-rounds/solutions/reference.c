#include <stdio.h>
#include <stdlib.h>

/* Sort by (round = ceil(a / k), position). Packed into 1 key: round * 2^20 + position. */
static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *key = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) {
        long long need;
        if (scanf("%lld", &need) != 1) return 0;
        long long v = (need + k - 1) / k;
        key[i] = (v << 20) | (i + 1);
    }
    qsort(key, n, sizeof(long long), cmp);
    char *out = malloc((size_t)n * 8 + 2);
    size_t pos = 0;
    for (int i = 0; i < n; i++) pos += sprintf(out + pos, i ? " %lld" : "%lld", key[i] & ((1 << 20) - 1));
    out[pos++] = '\n';
    fwrite(out, 1, pos, stdout);
    return 0;
}
