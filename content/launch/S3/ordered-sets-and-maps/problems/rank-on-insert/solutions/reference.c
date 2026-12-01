#include <stdio.h>
#include <stdlib.h>

/* C has no ordered set. Read everything, sort a copy, and give each value its place 1..n in
   sorted order; a Fenwick tree over the places counts the earlier values below a place. */
#define MAXN 80000
static int vals[MAXN], srt[MAXN], tree[MAXN + 1];
static int n;

static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

static int place(int v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (srt[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}

int main(void) {
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &vals[i]) != 1) return 0;
        srt[i] = vals[i];
    }
    qsort(srt, n, sizeof(int), asc);
    char *out = malloc((size_t)n * 7 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        int p = place(vals[i]), s = 0;
        for (int j = p - 1; j > 0; j -= j & -j) s += tree[j];
        for (int j = p; j <= n; j += j & -j) tree[j]++;
        len += sprintf(out + len, "%d%c", s, i + 1 < n ? ' ' : '\n');
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
