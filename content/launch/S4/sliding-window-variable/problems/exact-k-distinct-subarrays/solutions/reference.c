#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *x, const void *y) {
    int p = *(const int *)x, q = *(const int *)y;
    return (p > q) - (p < q);
}

/* Blocks with at most lim different ids; ids are already squeezed to 0..m-1. */
static long long at_most(const int *a, int n, int m, int lim, int *cnt) {
    for (int i = 0; i < m; i++) cnt[i] = 0;
    long long total = 0;
    int left = 0, distinct = 0;
    for (int right = 0; right < n; right++) {
        if (cnt[a[right]]++ == 0) distinct++;
        while (distinct > lim) {
            if (--cnt[a[left]] == 0) distinct--;
            left++;
        }
        total += right - left + 1;
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n), *s = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        s[i] = a[i];
    }
    /* squeeze the ids (up to 10^9) to 0..m-1 so a plain count array works */
    qsort(s, (size_t)n, sizeof(int), cmp_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || s[i] != s[i - 1]) s[m++] = s[i];
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (s[mid] < a[i]) lo = mid + 1; else hi = mid;
        }
        a[i] = lo;
    }
    int *cnt = malloc(sizeof(int) * (size_t)m);
    long long ans = at_most(a, n, m, k, cnt) - at_most(a, n, m, k - 1, cnt);
    printf("%lld\n", ans);
    free(a);
    free(s);
    free(cnt);
    return 0;
}
