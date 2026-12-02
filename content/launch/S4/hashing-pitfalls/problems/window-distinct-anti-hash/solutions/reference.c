#include <stdio.h>
#include <stdlib.h>

/* C has no hash map: compress the card numbers to 0..d-1 with a sorted copy and binary search,
   then keep the window counts in a plain array. Nothing in the input can slow that down. */
static int cmp_ll(const void *p, const void *q) {
    long long x = *(const long long *)p, y = *(const long long *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long *s = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        s[i] = a[i];
    }
    qsort(s, (size_t)n, sizeof(long long), cmp_ll);
    int d = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || s[i] != s[i - 1]) s[d++] = s[i];
    int *id = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = d - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (s[mid] < a[i]) lo = mid + 1; else hi = mid;
        }
        id[i] = lo;
    }
    int *cnt = calloc((size_t)d, sizeof(int));
    char *out = malloc((size_t)(n - w + 1) * 8 + 1);
    size_t len = 0;
    int distinct = 0;
    for (int i = 0; i < n; i++) {
        if (cnt[id[i]]++ == 0) distinct++;
        if (i >= w && --cnt[id[i - w]] == 0) distinct--;
        if (i >= w - 1) len += (size_t)sprintf(out + len, "%d\n", distinct);
    }
    fwrite(out, 1, len, stdout);
    free(a); free(s); free(id); free(cnt); free(out);
    return 0;
}
