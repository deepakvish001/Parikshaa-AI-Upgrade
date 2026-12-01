#include <stdio.h>
#include <stdlib.h>

typedef struct { long long d; int p; } Key; /* (distance, position) */

static unsigned long long seed = 505;
static int rnd(int m) { /* a small fixed random generator: a random index in 0..m-1 */
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % (unsigned long long)m);
}

static int key_cmp(const Key *x, const Key *y) {
    if (x->d != y->d) return x->d < y->d ? -1 : 1;
    return (x->p > y->p) - (x->p < y->p);
}

static int key_qsort_cmp(const void *x, const void *y) { return key_cmp((const Key *)x, (const Key *)y); }

/* Quickselect on keys: afterwards s[idx] holds the key sorting would put there, keys left of it are
   <= it and keys right of it are >= it. Random pivot, three-way partition. */
void select_key(Key *s, int n, int idx) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        Key v = s[lo + rnd(hi - lo + 1)], t;
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            int c = key_cmp(&s[i], &v);
            if (c < 0) { t = s[lt]; s[lt] = s[i]; s[i] = t; lt++; i++; }
            else if (c > 0) { t = s[i]; s[i] = s[gt]; s[gt] = t; gt--; }
            else i++;
        }
        if (idx < lt) hi = lt - 1;
        else if (idx <= gt) return;
        else lo = gt + 1;
    }
}

/* Writes the k stalls nearest to home h into res, ordered by (distance, position). */
void closest_k(const int *pos, int n, int h, int k, int *res) {
    Key *s = malloc(sizeof(Key) * n);
    for (int i = 0; i < n; i++) {
        long long d = (long long)pos[i] - h; /* up to 3 * 10^9: 64-bit */
        s[i].d = d < 0 ? -d : d;
        s[i].p = pos[i];
    }
    select_key(s, n, k - 1);
    qsort(s, k, sizeof(Key), key_qsort_cmp); /* sort only the k chosen keys */
    for (int i = 0; i < k; i++) res[i] = s[i].p;
    free(s);
}

int main(void) {
    int n, h, k;
    if (scanf("%d %d %d", &n, &h, &k) != 3) return 0;
    int *pos = malloc(sizeof(int) * n), *res = malloc(sizeof(int) * k);
    for (int i = 0; i < n; i++) scanf("%d", &pos[i]);
    closest_k(pos, n, h, k, res);
    for (int i = 0; i < k; i++) printf(i ? " %d" : "%d", res[i]);
    printf("\n");
    free(pos);
    free(res);
    return 0;
}
