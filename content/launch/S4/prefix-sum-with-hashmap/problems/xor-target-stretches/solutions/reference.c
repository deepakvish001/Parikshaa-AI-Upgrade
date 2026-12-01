#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so this one sorts instead: the stretch (l, r] has XOR x exactly when
   P[l] == P[r] ^ x, where P[0] = 0 and P[i] = a[1] ^ ... ^ a[i]. Sort the pairs (value, index) of
   all prefixes; for each r, count the prefixes with value P[r] ^ x and an index below r. */
typedef struct { long long v; int idx; } Pair;

static int cmp_pair(const void *p, const void *q) {
    const Pair *a = p, *b = q;
    if (a->v != b->v) return a->v < b->v ? -1 : 1;
    return (a->idx > b->idx) - (a->idx < b->idx);
}

/* first position in s[0..m) whose (v, idx) is not below (v, idx) */
static int lower(const Pair *s, int m, long long v, int idx) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (s[mid].v < v || (s[mid].v == v && s[mid].idx < idx)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    long long *P = malloc(sizeof(long long) * (size_t)(n + 1));
    Pair *s = malloc(sizeof(Pair) * (size_t)(n + 1));
    P[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long v;
        scanf("%lld", &v);
        P[i] = P[i - 1] ^ v;
    }
    for (int i = 0; i <= n; i++) { s[i].v = P[i]; s[i].idx = i; }
    qsort(s, (size_t)(n + 1), sizeof(Pair), cmp_pair);
    long long ans = 0;
    for (int r = 1; r <= n; r++) {
        long long need = P[r] ^ x;
        int from = lower(s, n + 1, need, 0);
        int to = lower(s, n + 1, need, r);   /* entries with value need and index < r */
        ans += to - from;
    }
    printf("%lld\n", ans);
    free(P);
    free(s);
    return 0;
}
