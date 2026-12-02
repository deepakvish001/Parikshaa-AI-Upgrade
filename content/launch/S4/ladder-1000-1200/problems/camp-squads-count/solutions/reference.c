#include <stdio.h>
#include <stdlib.h>

static long long s[200000];

static int cmp_desc(const void *a, const void *b) {
    long long p = *(const long long *)a, q = *(const long long *)b;
    return (p < q) - (p > q);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long x;
        scanf("%d %lld", &n, &x);
        for (int i = 0; i < n; i++) scanf("%lld", &s[i]);
        qsort(s, n, sizeof(long long), cmp_desc);
        long long squads = 0, size = 0;
        for (int i = 0; i < n; i++) {
            size++;
            if (size * s[i] >= x) {
                squads++;
                size = 0;
            }
        }
        printf("%lld\n", squads);
    }
    return 0;
}
