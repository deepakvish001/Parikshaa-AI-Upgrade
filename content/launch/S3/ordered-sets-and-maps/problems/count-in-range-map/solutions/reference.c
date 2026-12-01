#include <stdio.h>
#include <stdlib.h>

/* C has no sorted map. Read every line first, sort the different weights once, and keep the
   number of boxes per weight in an array cnt[] in that sorted order. A count finds the first
   weight >= l and the first weight > r with 2 binary searches and adds the counts between
   them; at most 1000 different weights exist, so that walk is short. */
#define MAXQ 50000
static int kind[MAXQ], a1[MAXQ], a2[MAXQ], keys[MAXQ], cnt[MAXQ];
static int D;

static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

/* number of keys < x (strict = 0) or <= x (strict = 1) */
static int bound(int x, int strict) {
    int lo = 0, hi = D;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < x || (strict && keys[mid] == x)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char op[8];
    int n = 0;
    for (int k = 0; k < q; k++) {
        if (scanf("%7s %d", op, &a1[k]) != 2) return 0;
        kind[k] = op[0] == 'a' ? 0 : 1;
        if (kind[k] == 1) {
            if (scanf("%d", &a2[k]) != 1) return 0;
        } else {
            keys[n++] = a1[k];
        }
    }
    qsort(keys, n, sizeof(int), asc);
    for (int k = 0; k < n; k++)
        if (D == 0 || keys[D - 1] != keys[k]) keys[D++] = keys[k];
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) {
        if (kind[k] == 0) {
            cnt[bound(a1[k], 0)]++;
        } else {
            long long total = 0;
            for (int j = bound(a1[k], 0), b = bound(a2[k], 1); j < b; j++) total += cnt[j];
            len += sprintf(out + len, "%lld\n", total);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
