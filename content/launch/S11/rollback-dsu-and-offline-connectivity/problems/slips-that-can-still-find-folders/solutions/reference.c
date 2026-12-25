#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int root, key, next;
    long long folders, slips;
} Entry;

#define SLOTS (1 << 21)
static int slot[SLOTS];
static Entry pool[1000000];
static int used = 0;
static int parent[30005], head[30005], held[30005];
static long long total = 0;

static Entry* lookup(int root, int key) {
    unsigned h = (unsigned)(root * 1000003u + (unsigned)key * 2654435761u);
    h &= SLOTS - 1;
    while (slot[h]) {
        Entry* e = &pool[slot[h] - 1];
        if (e->root == root && e->key == key) return e;
        h = (h + 1) & (SLOTS - 1);
    }
    pool[used].root = root;
    pool[used].key = key;
    pool[used].next = head[root];
    head[root] = used + 1;
    held[root]++;
    slot[h] = ++used;
    return &pool[used - 1];
}

static int top(int a) {
    while (parent[a] != a) {
        parent[a] = parent[parent[a]];
        a = parent[a];
    }
    return a;
}

static void join(int u, int v) {
    u = top(u);
    v = top(v);
    if (u == v) return;
    if (held[u] < held[v]) {
        int t = u;
        u = v;
        v = t;
    }
    parent[v] = u;
    for (int i = head[v]; i; i = pool[i - 1].next) {
        Entry* from = &pool[i - 1];
        Entry* have = lookup(u, from->key);
        total += from->folders * have->slips + from->slips * have->folders;
        have->folders += from->folders;
        have->slips += from->slips;
    }
}
/* Tube i joins tu[i] and tv[i]; out gets d+1 counts. */
void tally_slips(int n, const int* subject, const int* amount, int m, const int* tu, const int* tv, int d, long long* out) {
    for (int i = 1; i <= n; i++) {
        parent[i] = i;
        Entry* e = lookup(i, subject[i - 1]);
        e->folders = amount[i - 1] > 0 ? amount[i - 1] : 0;
        e->slips = amount[i - 1] < 0 ? -amount[i - 1] : 0;
    }
    for (int i = d; i < m; i++) join(tu[i], tv[i]);
    for (int day = d; day > 0; day--) {
        out[day] = total;
        join(tu[day - 1], tv[day - 1]);
    }
    out[0] = total;
}

int main(void) {
    int n, m, d;
    if (scanf("%d %d %d", &n, &m, &d) != 3) return 0;
    int* subject = (int*)malloc(n * sizeof(int));
    int* amount = (int*)malloc(n * sizeof(int));
    int* tu = (int*)malloc((m + 1) * sizeof(int));
    int* tv = (int*)malloc((m + 1) * sizeof(int));
    long long* out = (long long*)calloc(d + 1, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &subject[i]);
    for (int i = 0; i < n; i++) scanf("%d", &amount[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &tu[i], &tv[i]);
    tally_slips(n, subject, amount, m, tu, tv, d, out);
    for (int i = 0; i <= d; i++) printf("%lld ", out[i]);
    printf("\n");
    return 0;
}
