#include <stdio.h>
#include <stdlib.h>

typedef struct { long long s; int l, r; } Entry;

static Entry* hp;
static int hsize = 0;

static int less_than(const Entry* a, const Entry* b) {
    if (a->s != b->s) return a->s < b->s;
    return a->l < b->l; /* ties: the leftmost pair first */
}

static void hpush(Entry e) {
    int i = hsize++;
    hp[i] = e;
    while (i > 0 && less_than(&hp[i], &hp[(i - 1) / 2])) {
        Entry t = hp[i];
        hp[i] = hp[(i - 1) / 2];
        hp[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static Entry hpop(void) {
    Entry top = hp[0];
    hp[0] = hp[--hsize];
    int i = 0;
    for (;;) {
        int a = 2 * i + 1, b = a + 1, m = i;
        if (a < hsize && less_than(&hp[a], &hp[m])) m = a;
        if (b < hsize && less_than(&hp[b], &hp[m])) m = b;
        if (m == i) break;
        Entry t = hp[i];
        hp[i] = hp[m];
        hp[m] = t;
        i = m;
    }
    return top;
}

long long join_cost(long long* val, int n) {
    int* prv = malloc(sizeof(int) * n);
    int* nxt = malloc(sizeof(int) * n);
    char* alive = malloc(n);
    for (int i = 0; i < n; i++) {
        prv[i] = i - 1;
        nxt[i] = (i + 1 < n) ? i + 1 : -1;
        alive[i] = 1;
    }
    hp = malloc(sizeof(Entry) * (3 * n + 2)); /* n - 1 at the start, at most 2 per join */
    hsize = 0;
    for (int i = 0; i + 1 < n; i++) {
        Entry e = {val[i] + val[i + 1], i, i + 1};
        hpush(e);
    }
    long long total = 0;
    int joins = 0;
    while (joins < n - 1) {
        Entry e = hpop();
        int l = e.l, r = e.r;
        if (!alive[l] || !alive[r] || nxt[l] != r || val[l] + val[r] != e.s) continue; /* stale */
        val[l] = e.s;
        alive[r] = 0;
        nxt[l] = nxt[r];
        if (nxt[r] != -1) prv[nxt[r]] = l;
        total += e.s;
        joins++;
        if (prv[l] != -1) { Entry f = {val[prv[l]] + e.s, prv[l], l}; hpush(f); }
        if (nxt[l] != -1) { Entry f = {e.s + val[nxt[l]], l, nxt[l]}; hpush(f); }
    }
    free(prv);
    free(nxt);
    free(alive);
    free(hp);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* w = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", join_cost(w, n));
    free(w);
    return 0;
}
