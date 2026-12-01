#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we first replace every colour by its rank among the sorted colours
   (0..m-1) and keep the counts in a plain array. */
static int cmp_int(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *c = malloc(sizeof(int) * (size_t)n);
    int *sorted = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &c[i]);
        sorted[i] = c[i];
    }
    qsort(sorted, (size_t)n, sizeof(int), cmp_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || sorted[i] != sorted[i - 1]) sorted[m++] = sorted[i];
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < c[i]) lo = mid + 1; else hi = mid;
        }
        c[i] = lo;
    }
    int *cnt = calloc((size_t)m, sizeof(int));
    int l = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        cnt[c[r]]++;
        while (cnt[c[r]] > k) {
            cnt[c[l]]--;
            l++;
        }
        total += r - l + 1;
    }
    printf("%lld\n", total);
    free(c);
    free(sorted);
    free(cnt);
    return 0;
}
