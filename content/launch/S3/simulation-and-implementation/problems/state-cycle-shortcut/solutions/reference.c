#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* 1 night: count the trays, take 1 from every tray, drop empty trays, add 1 tray of size count.
   States are tray sizes sorted from big to small, stored one after another in 1 growing pool. A
   hash table (open addressing) maps a state to the night it was first seen. When a state comes
   back, the nights from mu = first[state] on repeat with length lam. k reaches 10^18: long long. */
#define MAXN 3000
static int *pool, *slen, *table;
static long long *start;
static long long pool_cap, used;
static int states_cap, tsize, cnt;

static unsigned long long hash_of(const int *a, int n) {
    unsigned long long h = 1469598103934665603ULL;
    for (int i = 0; i < n; i++) h = (h ^ (unsigned long long)a[i]) * 1099511628211ULL;
    return h ^ (unsigned long long)n;
}

static int cmp_desc(const void *x, const void *y) { return *(const int *)y - *(const int *)x; }

static int find(const int *a, int n, unsigned long long h) {
    for (int p = (int)(h % (unsigned long long)tsize);; p = (p + 1) % tsize) {
        int id = table[p];
        if (id < 0) return -1;
        if (slen[id] == n && memcmp(pool + start[id], a, sizeof(int) * (size_t)n) == 0) return id;
    }
}

static void insert(int id) {
    unsigned long long h = hash_of(pool + start[id], slen[id]);
    int p = (int)(h % (unsigned long long)tsize);
    while (table[p] >= 0) p = (p + 1) % tsize;
    table[p] = id;
}

static void rebuild(int size) {
    free(table);
    tsize = size;
    table = malloc(sizeof(int) * (size_t)tsize);
    for (int i = 0; i < tsize; i++) table[i] = -1;
    for (int id = 0; id < cnt; id++) insert(id);
}

static void store(const int *a, int n) {
    if (cnt == states_cap) {
        states_cap *= 2;
        start = realloc(start, sizeof(long long) * (size_t)states_cap);
        slen = realloc(slen, sizeof(int) * (size_t)states_cap);
    }
    while (used + n > pool_cap) {
        pool_cap *= 2;
        pool = realloc(pool, sizeof(int) * (size_t)pool_cap);
    }
    start[cnt] = used;
    slen[cnt] = n;
    memcpy(pool + used, a, sizeof(int) * (size_t)n);
    used += n;
    cnt++;
    if (2 * cnt > tsize) rebuild(4 * tsize + 1);
    else insert(cnt - 1);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    states_cap = 1024;
    pool_cap = 1 << 20;
    start = malloc(sizeof(long long) * (size_t)states_cap);
    slen = malloc(sizeof(int) * (size_t)states_cap);
    pool = malloc(sizeof(int) * (size_t)pool_cap);
    char *out = malloc((size_t)4 * 1024 * 1024);
    size_t olen = 0;
    static int cur[MAXN + 2], nxt[MAXN + 2];
    while (t--) {
        int n;
        long long k;
        if (scanf("%d %lld", &n, &k) != 2) return 0;
        for (int i = 0; i < n; i++) if (scanf("%d", &cur[i]) != 1) return 0;
        qsort(cur, (size_t)n, sizeof(int), cmp_desc);
        cnt = 0;
        used = 0;
        table = NULL;
        rebuild(4099);
        int len = n, repeat = -1;
        while ((long long)cnt <= k) {
            repeat = find(cur, len, hash_of(cur, len));
            if (repeat >= 0) break;
            store(cur, len);
            int m = 0;
            for (int i = 0; i < len; i++) if (cur[i] > 1) nxt[m++] = cur[i] - 1;
            nxt[m++] = len;
            qsort(nxt, (size_t)m, sizeof(int), cmp_desc);
            memcpy(cur, nxt, sizeof(int) * (size_t)m);
            len = m;
        }
        long long idx;
        if (k < (long long)cnt) idx = k;
        else {
            long long mu = repeat, lam = cnt - mu;
            idx = mu + (k - mu) % lam;
        }
        const int *a = pool + start[idx];
        for (int i = 0; i < slen[idx]; i++) olen += (size_t)sprintf(out + olen, i ? " %d" : "%d", a[i]);
        out[olen++] = '\n';
    }
    fwrite(out, 1, olen, stdout);
    return 0;
}
