#include <stdio.h>
#include <stdlib.h>

static int up(const void* pa, const void* pb) {
    long long x = *(const long long*)pa, y = *(const long long*)pb;
    return (x > y) - (x < y);
}

static long long a[100000], b[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    qsort(a, n, sizeof(long long), up);
    qsort(b, n, sizeof(long long), up);
    long long total = 0; /* up to 10^17: long long */
    for (int i = 0; i < n; i++) total += a[i] * b[n - 1 - i]; /* smallest rate with the longest route */
    printf("%lld\n", total);
    return 0;
}
