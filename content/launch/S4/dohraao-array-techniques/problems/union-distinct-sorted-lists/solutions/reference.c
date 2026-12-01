#include <stdio.h>

static long long a[100000], b[100000];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    for (int k = 0; k < m; k++) scanf("%lld", &b[k]);
    /* Merge with 2 pointers; a value is new when it differs from the last value counted. */
    int i = 0, j = 0;
    long long count = 0, last = 0;
    while (i < n || j < m) {
        long long x;
        if (j == m || (i < n && a[i] <= b[j])) x = a[i++];
        else x = b[j++];
        if (count > 0 && x == last) continue;
        count++;
        last = x;
    }
    printf("%lld\n", count);
    return 0;
}
