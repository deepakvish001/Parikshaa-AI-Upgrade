#include <stdio.h>
#include <stdlib.h>

/* Saplings i < j are on one slope when a[i] - i == a[j] - j. Sort the keys a[i] - i;
   a group of g equal keys gives g * (g - 1) / 2 pairs. The total passes 2^31 - 1: long long. */
static long long key[100005];

static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        long long h;
        scanf("%lld", &h);
        key[i - 1] = h - i;
    }
    qsort(key, n, sizeof(long long), cmp);
    long long ans = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && key[j] == key[i]) j++;
        long long g = j - i;
        ans += g * (g - 1) / 2;
        i = j;
    }
    printf("%lld\n", ans);
    return 0;
}
