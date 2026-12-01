#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

/* a is sorted. Count the pairs i < j with a[i] + a[j] <= x. */
static long long count_upto(const long long* a, int n, long long x) {
    int l = 0, r = n - 1;
    long long cnt = 0;
    while (l < r) {
        if (a[l] + a[r] <= x) {
            cnt += r - l;
            l++;
        } else {
            r--;
        }
    }
    return cnt;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long* a = malloc(sizeof(long long) * 200000);
    while (t--) {
        int n;
        long long L, R;
        scanf("%d %lld %lld", &n, &L, &R);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        qsort(a, (size_t)n, sizeof(long long), cmp_ll);
        printf("%lld\n", count_upto(a, n, R) - count_upto(a, n, L - 1));
    }
    free(a);
    return 0;
}
