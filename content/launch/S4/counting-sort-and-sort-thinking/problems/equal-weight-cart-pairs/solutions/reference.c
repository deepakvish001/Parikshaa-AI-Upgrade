#include <stdio.h>
#include <stdlib.h>

static long long w[200000];

static int cmp_ll(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int m = 2 * n;
    /* A cart total can reach 4 * 10^9, so long long. */
    for (int i = 0; i < m; i++) scanf("%lld", &w[i]);
    /* Once sorted, the lightest parcel must share a cart with the heaviest one. */
    qsort(w, m, sizeof(long long), cmp_ll);
    long long target = w[0] + w[m - 1];
    int ok = 1;
    for (int i = 0; i < n; i++) {
        if (w[i] + w[m - 1 - i] != target) {
            ok = 0;
            break;
        }
    }
    if (ok) printf("YES %lld\n", target);
    else printf("NO\n");
    return 0;
}
