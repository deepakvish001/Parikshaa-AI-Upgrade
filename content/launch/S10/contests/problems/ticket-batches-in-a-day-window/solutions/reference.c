#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP (1 << 17)
static int tree[2 * TOP], live_tree[2 * TOP], low[TOP], high[TOP];
static int bit[40002];

static void add(int n, int i, int d) {
    for (; i <= n; i += i & -i) bit[i] += d;
}

static void put(int* t, int at, int value) {
    int node = at + TOP;
    t[node] = value;
    for (node >>= 1; node; node >>= 1) t[node] = t[2 * node] > t[2 * node + 1] ? t[2 * node] : t[2 * node + 1];
}

static int range_max(const int* t, int lo, int hi) {
    int best = 0;
    for (lo += TOP, hi += TOP + 1; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) {
            if (t[lo] > best) best = t[lo];
            lo++;
        }
        if (hi & 1) {
            --hi;
            if (t[hi] > best) best = t[hi];
        }
    }
    return best;
}

/* a[0] is the ticket of day 1. Query i is (ql[i], qr[i]); write its answer into answer[i]. */
void count_batches(int n, const int* a, int g, int q, const int* ql, const int* qr, int* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int r = 0; r <= n; r++) head[r] = -1;
    for (int i = 0; i < q; i++) {
        next[i] = head[qr[i]];
        head[qr[i]] = i;
    }
    for (int r = 1; r <= n; r++) {
        int u = a[r - 1];
        int from = u - g > 1 ? u - g : 1;
        int v;
        while (from < u && (v = range_max(live_tree, from, u - 1)) > 0) {
            add(n, low[v], -1);
            add(n, high[v] + 1, 1);
            put(live_tree, v, 0);
        }
        if (live_tree[u + TOP]) {
            add(n, low[u], -1);
            add(n, high[u] + 1, 1);
        }
        put(live_tree, u, u);
        put(tree, u, r);
        int to = u + g < TOP - 1 ? u + g : TOP - 1;
        low[u] = range_max(tree, u + 1, to) + 1;
        high[u] = r;
        add(n, low[u], 1);
        add(n, r + 1, -1);
        for (int k = head[r]; k >= 0; k = next[k]) {
            int total = 0;
            for (int i = ql[k]; i; i &= i - 1) total += bit[i];
            answer[k] = total;
        }
    }
    free(head);
    free(next);
}

int main(void) {
    int n, q, g;
    if (scanf("%d %d %d", &n, &q, &g) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* ql = (int*)malloc(q * sizeof(int));
    int* qr = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &ql[i], &qr[i]);
    count_batches(n, a, g, q, ql, qr, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
