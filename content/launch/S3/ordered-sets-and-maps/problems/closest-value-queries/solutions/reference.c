#include <stdio.h>
#include <stdlib.h>

/* C has no sorted set. Read every line first and sort the different values once. A Fenwick tree
   over the sorted values marks which ones are on the board. If t values on the board are < v,
   the t-th one is the largest value < v and the (t + 1)-th is the smallest value >= v.
   Distances use long long, because a gap can be 4 * 10^9. */
#define MAXQ 50000
static int kind[MAXQ], val[MAXQ], keys[MAXQ], on[MAXQ], tree[MAXQ + 1];
static int D, LOG;

static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

/* number of different values < v */
static int below(int v) {
    int lo = 0, hi = D;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static void bump(int i, int d) {
    for (i++; i <= D; i += i & -i) tree[i] += d;
}

static int prefix(int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
}

/* index of the r-th value on the board in sorted order (r >= 1) */
static int kth(int r) {
    int at = 0;
    for (int step = LOG; step > 0; step >>= 1)
        if (at + step <= D && tree[at + step] < r) {
            at += step;
            r -= tree[at];
        }
    return at;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char op[16];
    for (int k = 0; k < q; k++) {
        if (scanf("%15s %d", op, &val[k]) != 2) return 0;
        kind[k] = op[0] == 'i' ? 0 : op[0] == 'e' ? 1 : 2;
        keys[k] = val[k];
    }
    qsort(keys, q, sizeof(int), asc);
    for (int k = 0; k < q; k++)
        if (D == 0 || keys[D - 1] != keys[k]) keys[D++] = keys[k];
    LOG = 1;
    while (LOG * 2 <= D) LOG *= 2;
    int total = 0;
    char *out = malloc((size_t)q * 13 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) {
        int v = val[k];
        int id = below(v); /* v itself is one of the keys */
        if (kind[k] == 0) {
            if (!on[id]) {
                on[id] = 1;
                bump(id, 1);
                total++;
            }
        } else if (kind[k] == 1) {
            if (on[id]) {
                on[id] = 0;
                bump(id, -1);
                total--;
            }
        } else if (total == 0) {
            len += sprintf(out + len, "NONE\n");
        } else {
            int t = prefix(id);
            long long best;
            if (t == total) {
                best = keys[kth(t)];
            } else if (t == 0) {
                best = keys[kth(1)];
            } else {
                long long lo = keys[kth(t)], hi = keys[kth(t + 1)];
                best = (v - lo <= hi - v) ? lo : hi;
            }
            len += sprintf(out + len, "%lld\n", best);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
