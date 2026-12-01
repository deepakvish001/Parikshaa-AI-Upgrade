#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no multiset. Read every operation, sort the different bids once, and keep a count
   per bid in a Fenwick tree. The smallest bid is the 1st copy in sorted order and the largest
   is the size-th copy. */
#define MAXQ 40000
static int kind[MAXQ], val[MAXQ], keys[MAXQ], id[MAXQ], tree[MAXQ + 1];
static int D;

static int asc(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

static int rank_of(int x) {
    int lo = 0, hi = D - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}

static int kth(int k) {
    int p = 0, step = 1;
    while (step * 2 <= D) step *= 2;
    for (; step; step /= 2)
        if (p + step <= D && tree[p + step] < k) {
            p += step;
            k -= tree[p];
        }
    return keys[p];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char w[16];
    int m = 0;
    for (int k = 0; k < q; k++) {
        if (scanf("%15s", w) != 1) return 0;
        kind[k] = w[0] == 'a' ? 1 : (w[0] == 'r' ? -1 : 0);
        if (kind[k] != 0) {
            if (scanf("%d", &val[k]) != 1) return 0;
            keys[m++] = val[k];
        }
    }
    qsort(keys, m, sizeof(int), asc);
    D = 0;
    for (int i = 0; i < m; i++)
        if (D == 0 || keys[D - 1] != keys[i]) keys[D++] = keys[i];
    char *out = malloc((size_t)q * 24 + 1);
    size_t len = 0;
    int size = 0;
    for (int k = 0; k < q; k++) {
        if (kind[k] == 0) {
            if (size == 0) len += sprintf(out + len, "EMPTY\n");
            else len += sprintf(out + len, "%d %d\n", kth(1), kth(size));
            continue;
        }
        for (int i = rank_of(val[k]); i <= D; i += i & -i) tree[i] += kind[k];
        size += kind[k];
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
