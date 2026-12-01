#include <stdio.h>
#include <stdlib.h>

/* C has no sorted map. Every block starts at the l of some booking, so read all bookings first
   and sort the different l values once. A Fenwick tree over them marks which values start a
   block now, and endOf[] holds that block's end. kth(t) finds the t-th start in sorted order,
   so the block just before l and the blocks after it are found in O(log n) each. Totals are
   long long: they can reach 4 * 10^9 + 1. */
#define MAXN 40000
static long long L[MAXN], R[MAXN], keys[MAXN], endOf[MAXN];
static int tree[MAXN + 1];
static int D, LOG, count;

static int asc(const void *p, const void *q) {
    long long a = *(const long long *)p, b = *(const long long *)q;
    return (a > b) - (a < b);
}

/* index of the key equal to v */
static int idx(long long v) {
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

/* how many starts are among keys[0..i) */
static int prefix(int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
}

/* index of the t-th start in sorted order (t >= 1) */
static int kth(int t) {
    int at = 0;
    for (int step = LOG; step > 0; step >>= 1)
        if (at + step <= D && tree[at + step] < t) {
            at += step;
            t -= tree[at];
        }
    return at;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) {
        if (scanf("%lld %lld", &L[k], &R[k]) != 2) return 0;
        keys[k] = L[k];
    }
    qsort(keys, n, sizeof(long long), asc);
    for (int k = 0; k < n; k++)
        if (D == 0 || keys[D - 1] != keys[k]) keys[D++] = keys[k];
    LOG = 1;
    while (LOG * 2 <= D) LOG *= 2;
    long long total = 0;
    char *out = malloc((size_t)n * 24 + 1);
    size_t len = 0;
    for (int k = 0; k < n; k++) {
        long long l = L[k], r = R[k];
        int t = prefix(idx(l) + 1); /* starts <= l */
        int rank = t + 1;           /* first block that starts after l */
        if (t > 0 && endOf[kth(t)] >= l - 1) rank = t;
        while (rank <= count) {
            int b = kth(rank);
            if (keys[b] > r + 1) break;
            if (keys[b] < l) l = keys[b];
            if (endOf[b] > r) r = endOf[b];
            total -= endOf[b] - keys[b] + 1;
            bump(b, -1);
            count--; /* the next block now has the same rank */
        }
        int id = idx(l);
        endOf[id] = r;
        bump(id, 1);
        count++;
        total += r - l + 1;
        len += sprintf(out + len, "%d %lld\n", count, total);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
