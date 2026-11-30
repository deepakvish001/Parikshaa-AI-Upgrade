#include <stdio.h>

static long long v[100000], evens[100000];

/* Copy the even values of v (n of them) into evens, in the same order. Returns how many. */
int collect_evens(const long long *v, int n, long long *evens) {
    int k = 0;
    for (int i = 0; i < n; i++) {
        long long x = v[i];
        if (x % 2 != 0) continue;
        evens[k] = x;
        k++;
    }
    return k;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    int k = collect_evens(v, n, evens);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", evens[i]);
    }
    putchar('\n');
    return 0;
}
