#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define INF 1000000000000LL

static int to[2100], nxt[2100], head[105], level[105], at[105], used, nodes;
static long long cap[2100];

static void add_one(int u, int v, long long c) {
    to[used] = v;
    cap[used] = c;
    nxt[used] = head[u];
    head[u] = used++;
}

static void add_link(int u, int v, long long c) {
    add_one(u, v, c);
    add_one(v, u, 0);
}

static int layers(int s, int t) {
    int order[105], size = 1;
    for (int i = 0; i <= nodes; i++) level[i] = -1;
    level[s] = 0;
    order[0] = s;
    for (int i = 0; i < size; i++) {
        int u = order[i];
        for (int e = head[u]; e >= 0; e = nxt[e])
            if (cap[e] && level[to[e]] < 0) {
                level[to[e]] = level[u] + 1;
                order[size++] = to[e];
            }
    }
    return level[t] >= 0;
}

static long long push_flow(int u, int t, long long limit) {
    if (u == t) return limit;
    for (; at[u] >= 0; at[u] = nxt[at[u]]) {
        int e = at[u], v = to[e];
        if (!cap[e] || level[v] != level[u] + 1) continue;
        long long got = push_flow(v, t, limit < cap[e] ? limit : cap[e]);
        if (got) {
            cap[e] -= got;
            cap[e ^ 1] += got;
            return got;
        }
    }
    return 0;
}

/* links: 3 numbers each; hired: 2 each; nights: k each; writes q answers */
void fish_per_night(int n, int m, int k, int q, const int* links, const int* hired, const long long* nights, long long* answers) {
    long long base[64];
    nodes = n;
    for (int mask = 0; mask < (1 << k); mask++) {
        used = 0;
        for (int i = 0; i <= n; i++) head[i] = -1;
        for (int i = 0; i < m; i++) add_link(links[3 * i], links[3 * i + 1], links[3 * i + 2]);
        for (int i = 0; i < k; i++)
            if (!(mask >> i & 1)) add_link(hired[2 * i], hired[2 * i + 1], INF);
        long long total = 0, got;
        while (layers(1, n)) {
            for (int i = 0; i <= n; i++) at[i] = head[i];
            while ((got = push_flow(1, n, INF * 100)) > 0) total += got;
        }
        base[mask] = total;
    }
    for (int j = 0; j < q; j++) {
        long long best = base[0];
        for (int mask = 1; mask < (1 << k); mask++) {
            long long value = base[mask];
            for (int i = 0; i < k; i++)
                if (mask >> i & 1) value += nights[(long long)j * k + i];
            if (value < best) best = value;
        }
        answers[j] = best;
    }
}

int main(void) {
    int n, m, k, q;
    if (scanf("%d %d %d %d", &n, &m, &k, &q) != 4) return 0;
    int* links = (int*)malloc((3 * m + 1) * sizeof(int));
    int hired[12];
    long long* nights = (long long*)malloc((long long)q * k * sizeof(long long));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &links[i]);
    for (int i = 0; i < 2 * k; i++) scanf("%d", &hired[i]);
    for (int i = 0; i < q * k; i++) scanf("%lld", &nights[i]);
    fish_per_night(n, m, k, q, links, hired, nights, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    free(links), free(nights), free(answers);
    return 0;
}
