#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    int *ids = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        ids[i] = a[i];
    }
    /* compress the colours to 0..m-1 with sort + binary search */
    qsort(ids, (size_t)n, sizeof(int), cmp_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || ids[m - 1] != ids[i]) ids[m++] = ids[i];
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ids[mid] < a[i]) lo = mid + 1; else hi = mid;
        }
        a[i] = lo;
    }
    int *f = calloc((size_t)m, sizeof(int));
    int *cnt = calloc((size_t)k + 2, sizeof(int));
    int maxf = 0, best = k;
    for (int i = 0; i < n; i++) {
        int c = f[a[i]]++;
        cnt[c]--;
        cnt[c + 1]++;
        if (c + 1 > maxf) maxf = c + 1;
        if (i >= k) {
            int y = a[i - k];
            c = f[y]--;
            cnt[c]--;
            if (c == maxf && cnt[c] == 0) maxf--;
            cnt[c - 1]++;
        }
        if (i >= k - 1 && k - maxf < best) best = k - maxf;
    }
    printf("%d\n", best);
    free(a);
    free(ids);
    free(f);
    free(cnt);
    return 0;
}
