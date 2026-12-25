#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[405], nxt[8000], dest[8000], level[405], at[405], order[405];
static long long cap[8000];
static int arcs, sink;

static void arc(int x, int y, long long size) {
    dest[arcs] = y;
    cap[arcs] = size;
    nxt[arcs] = head[x];
    head[x] = arcs++;
}

static void join(int x, int y, long long forward, long long backward) {
    arc(x, y, forward);
    arc(y, x, backward);
}

static long long push(int x, long long limit) {
    if (x == sink) return limit;
    for (; at[x] >= 0; at[x] = nxt[at[x]]) {
        int e = at[x], y = dest[e];
        if (cap[e] > 0 && level[y] == level[x] + 1) {
            long long got = push(y, limit < cap[e] ? limit : cap[e]);
            if (got > 0) {
                cap[e] -= got;
                cap[e ^ 1] += got;
                return got;
            }
        }
    }
    return 0;
}

/* north i costs nr[i] or nb[i], south j costs sr[j] or sb[j]; crossing k fines c[k] for equal colours. */
long long cheapest_awnings(int p, int q, int m, const int* nr, const int* nb, const int* sr, const int* sb, const int* a, const int* b, const int* c) {
    sink = p + q + 1;
    arcs = 0;
    memset(head, -1, sizeof(head));
    for (int i = 0; i < p; i++) {
        join(0, i + 1, nb[i], 0);
        join(i + 1, sink, nr[i], 0);
    }
    for (int j = 0; j < q; j++) {
        join(0, p + j + 1, sr[j], 0);
        join(p + j + 1, sink, sb[j], 0);
    }
    for (int k = 0; k < m; k++) join(a[k], p + b[k], c[k], c[k]);
    long long total = 0;
    while (1) {
        memset(level, -1, sizeof(level));
        level[0] = 0;
        order[0] = 0;
        int count = 1;
        for (int i = 0; i < count; i++) {
            int x = order[i];
            for (int e = head[x]; e >= 0; e = nxt[e])
                if (cap[e] > 0 && level[dest[e]] < 0) {
                    level[dest[e]] = level[x] + 1;
                    order[count++] = dest[e];
                }
        }
        if (level[sink] < 0) return total;
        memcpy(at, head, sizeof(head));
        for (long long got = push(0, 1LL << 60); got > 0; got = push(0, 1LL << 60)) total += got;
    }
}

int main(void) {
    int p, q, m;
    static int nr[205], nb[205], sr[205], sb[205], a[3005], b[3005], c[3005];
    if (scanf("%d %d %d", &p, &q, &m) != 3) return 0;
    for (int i = 0; i < p; i++) scanf("%d", &nr[i]);
    for (int i = 0; i < p; i++) scanf("%d", &nb[i]);
    for (int j = 0; j < q; j++) scanf("%d", &sr[j]);
    for (int j = 0; j < q; j++) scanf("%d", &sb[j]);
    for (int k = 0; k < m; k++) scanf("%d %d %d", &a[k], &b[k], &c[k]);
    printf("%lld\n", cheapest_awnings(p, q, m, nr, nb, sr, sb, a, b, c));
    return 0;
}
