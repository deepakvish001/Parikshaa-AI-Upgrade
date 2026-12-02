#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    long long *days = malloc(sizeof(long long) * (size_t)(4 * m));   /* every review day */
    for (int i = 0; i < m; i++) {
        long long d;
        scanf("%lld", &d);
        days[4 * i] = d + 1; days[4 * i + 1] = d + 3; days[4 * i + 2] = d + 7; days[4 * i + 3] = d + 21;
    }
    int total = 4 * m;
    qsort(days, (size_t)total, sizeof(long long), cmp_ll);
    while (q--) {
        long long l, r;
        scanf("%lld %lld", &l, &r);
        int lo = 0, hi = total - 1, first = total;   /* first index with days[i] >= l */
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (days[mid] >= l) { first = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        int last = -1;   /* last index with days[i] <= r */
        lo = 0; hi = total - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (days[mid] <= r) { last = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        printf("%d\n", last - first + 1);
    }
    free(days);
    return 0;
}
