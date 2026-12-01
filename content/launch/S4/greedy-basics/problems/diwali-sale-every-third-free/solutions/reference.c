#include <stdio.h>
#include <stdlib.h>

static long long p[200000];

static int dearest_first(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    qsort(p, n, sizeof p[0], dearest_first);
    /* Every third item from the top, the cheapest of its bill of 3, is free. */
    long long pay = 0;
    for (int i = 0; i < n; i++)
        if (i % 3 != 2) pay += p[i];
    printf("%lld\n", pay);
    return 0;
}
