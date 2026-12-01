#include <stdio.h>
#include <stdlib.h>

/* A small open-addressing hash table: bucket id -> the latest index that fell into it. */
static long long *keys;
static int *vals;
static unsigned char *used;
static size_t cap;

static size_t slot_of(long long key) {
    unsigned long long h = (unsigned long long)key * 11400714819323198485ULL;
    size_t s = (size_t)(h >> 20) & (cap - 1);
    while (used[s] && keys[s] != key) s = (s + 1) & (cap - 1);
    return s;
}

int main(void) {
    int n, k;
    long long t;
    if (scanf("%d %d %lld", &n, &k, &t) != 3) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    cap = 1;
    while (cap < (size_t)(4 * n + 4)) cap <<= 1;
    keys = malloc(sizeof(long long) * cap);
    vals = malloc(sizeof(int) * cap);
    used = calloc(cap, 1);
    long long w = t + 1;
    int ans_i = 0, ans_j = 0;
    for (int j = 1; j <= n; j++) {
        long long b = a[j] / w;
        if (a[j] % w < 0) b--;   /* round down for negative readings */
        int best = 0;
        for (long long nb = b - 1; nb <= b + 1; nb++) {
            size_t s = slot_of(nb);
            if (!used[s]) continue;
            int i = vals[s];
            long long d = a[i] - a[j];
            if (d < 0) d = -d;
            if (j - i <= k && d <= t && i > best) best = i;
        }
        if (best > 0) {
            ans_i = best;
            ans_j = j;
            break;
        }
        size_t s = slot_of(b);
        used[s] = 1;
        keys[s] = b;
        vals[s] = j;
    }
    if (ans_j > 0) printf("%d %d\n", ans_i, ans_j);
    else printf("-1\n");
    free(a); free(keys); free(vals); free(used);
    return 0;
}
