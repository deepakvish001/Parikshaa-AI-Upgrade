#include <stdio.h>
#include <stdlib.h>

/* C has no hash map: sort the n + 1 prefix sums (with their positions) instead. For each prefix
   P[r], count the earlier prefixes equal to P[r] - k. Sorting by (value, position) puts every
   value's positions in order, so a binary search per r counts them. O(n log n). */
typedef struct {
    long long v;
    int i;
} Pre;

static int cmp_pre(const void *pa, const void *pb) {
    const Pre *a = pa, *b = pb;
    if (a->v != b->v) return (a->v > b->v) - (a->v < b->v);
    return (a->i > b->i) - (a->i < b->i);
}

/* the first index in s[0..m) with (v, i) >= (value, idx) */
static int lower(const Pre *s, int m, long long value, int idx) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (s[mid].v < value || (s[mid].v == value && s[mid].i < idx)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)(n + 1));
    Pre *s = malloc(sizeof(Pre) * (size_t)(n + 1));
    p[0] = 0;
    for (int r = 1; r <= n; r++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        p[r] = p[r - 1] + x;
    }
    for (int r = 0; r <= n; r++) {
        s[r].v = p[r];
        s[r].i = r;
    }
    qsort(s, (size_t)(n + 1), sizeof(Pre), cmp_pre);
    long long ans = 0;
    for (int r = 1; r <= n; r++) {
        long long want = p[r] - k;
        /* prefixes with value want and position < r */
        ans += lower(s, n + 1, want, r) - lower(s, n + 1, want, 0);
    }
    printf("%lld\n", ans);
    free(p);
    free(s);
    return 0;
}
