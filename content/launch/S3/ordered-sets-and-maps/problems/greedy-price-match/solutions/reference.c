#include <stdio.h>
#include <stdlib.h>

/* C has no sorted multiset. Sort the cards once; slot s (1..n) holds vals[s - 1]. parent[s]
   points left to a slot that may still be free, so find(s) is the rightmost free slot <= s,
   and 0 means no card is left. Taking slot r sets parent[r] = r - 1. */
#define MAXN 60000
static int vals[MAXN], parent[MAXN + 1];

static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

static int find(int s) {
    while (parent[s] != s) {
        parent[s] = parent[parent[s]];
        s = parent[s];
    }
    return s;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &vals[i]) != 1) return 0;
    qsort(vals, n, sizeof(int), asc);
    for (int s = 0; s <= n; s++) parent[s] = s;
    char *out = malloc((size_t)m * 9 + 1);
    size_t len = 0;
    for (int j = 0; j < m; j++) {
        int b;
        if (scanf("%d", &b) != 1) return 0;
        int lo = 0, hi = n; /* number of cards <= b */
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (vals[mid] <= b) lo = mid + 1;
            else hi = mid;
        }
        int r = find(lo);
        if (r == 0) {
            len += sprintf(out + len, "-1\n");
        } else {
            parent[r] = r - 1;
            len += sprintf(out + len, "%d\n", vals[r - 1]);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
