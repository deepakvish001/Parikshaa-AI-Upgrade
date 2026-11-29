#include <stdio.h>
#include <stdlib.h>

/* C has no sorted set. Read every line first and sort the different values once. A Fenwick tree
   over the sorted values marks which ones are in the set. If t values in the set are < x, the
   t-th one is the largest value < x and the (t + 1)-th the smallest value >= x; walking left
   and right is then just t - 1, t - 2, ... and t + 2, t + 3, ..., each found by kth().
   Distances use long long, because a gap can be 4 * 10^9. */
#define MAXQ 40000
static int kind[MAXQ], val[MAXQ], kk[MAXQ], keys[MAXQ], on[MAXQ], tree[MAXQ + 1];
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

/* the r-th value in the set in sorted order (r >= 1) */
static long long kth(int r) {
    int at = 0;
    for (int step = LOG; step > 0; step >>= 1)
        if (at + step <= D && tree[at + step] < r) {
            at += step;
            r -= tree[at];
        }
    return keys[at];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char op[16];
    for (int t = 0; t < q; t++) {
        if (scanf("%15s %d", op, &val[t]) != 2) return 0;
        kind[t] = op[0] == 'i' ? 0 : op[0] == 'e' ? 1 : 2;
        if (kind[t] == 2 && scanf("%d", &kk[t]) != 1) return 0;
        keys[t] = val[t];
    }
    qsort(keys, q, sizeof(int), asc);
    for (int t = 0; t < q; t++)
        if (D == 0 || keys[D - 1] != keys[t]) keys[D++] = keys[t];
    LOG = 1;
    while (LOG * 2 <= D) LOG *= 2;
    int size = 0;
    char *out = malloc((size_t)70000 * 12 + (size_t)q * 6 + 16);
    size_t len = 0;
    for (int t = 0; t < q; t++) {
        long long x = val[t];
        int id = below(val[t]); /* x itself is one of the keys */
        if (kind[t] == 0) {
            if (!on[id]) on[id] = 1, bump(id, 1), size++;
        } else if (kind[t] == 1) {
            if (on[id]) on[id] = 0, bump(id, -1), size--;
        } else if (size == 0) {
            len += sprintf(out + len, "NONE\n");
        } else {
            int a = prefix(id), b = a + 1; /* ranks: a is the largest value < x */
            for (int got = 0; got < kk[t] && (a >= 1 || b <= size); got++) {
                long long w;
                if (b > size) w = kth(a--);
                else if (a < 1) w = kth(b++);
                else {
                    long long lo = kth(a), hi = kth(b);
                    if (x - lo <= hi - x) w = lo, a--;
                    else w = hi, b++;
                }
                len += sprintf(out + len, got ? " %lld" : "%lld", w);
            }
            out[len++] = '\n';
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
