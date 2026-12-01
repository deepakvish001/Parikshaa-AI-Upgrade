#include <stdio.h>
#include <stdlib.h>

#define S (1LL << 17)

static long long a[100000], b[100000], menu[100000], keys[100000];

static int cmp_ll(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < m; i++) scanf("%lld", &b[i]);
    /* (code, menu place) packed as code * S + place, sorted by code. */
    for (int i = 0; i < m; i++) menu[i] = b[i] * S + i;
    qsort(menu, m, sizeof(long long), cmp_ll);
    /* A menu dish gets its place 0..m-1; any other dish gets m + code. */
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (menu[mid] < x * S) lo = mid + 1;
            else hi = mid;
        }
        keys[i] = (lo < m && menu[lo] / S == x) ? menu[lo] % S : m + x;
    }
    qsort(keys, n, sizeof(long long), cmp_ll);
    for (int i = 0; i < n; i++) {
        long long k = keys[i];
        printf(i ? " %lld" : "%lld", k < m ? b[k] : k - m);
    }
    printf("\n");
    return 0;
}
