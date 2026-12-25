#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int to[4000], cap[4000], after[4000], first[64], arcs;
static long long cost[4000];

static void join(int u, int v, int room, long long price) {
    to[arcs] = v; cap[arcs] = room; cost[arcs] = price; after[arcs] = first[u]; first[u] = arcs++;
    to[arcs] = u; cap[arcs] = 0; cost[arcs] = -price; after[arcs] = first[v]; first[v] = arcs++;
}

static long long cheapest(int size, int source, int sink, int need) {
    long long total = 0;
    for (int unit = 0; unit < need; unit++) {
        long long far[64];
        int via[64], waiting[64] = {0}, queue[64], head = 0, held = 1;
        for (int i = 0; i < size; i++) far[i] = 4000000000000000000LL;
        far[source] = 0;
        queue[0] = source;
        while (held) {
            int x = queue[head];
            head = (head + 1) % 64;
            held--;
            waiting[x] = 0;
            for (int e = first[x]; e >= 0; e = after[e]) {
                int y = to[e];
                if (cap[e] && far[x] + cost[e] < far[y]) {
                    far[y] = far[x] + cost[e];
                    via[y] = e;
                    if (!waiting[y]) { waiting[y] = 1; queue[(head + held) % 64] = y; held++; }
                }
            }
        }
        total += far[sink];
        for (int y = sink; y != source; y = to[via[y] ^ 1]) {
            cap[via[y]]--;
            cap[via[y] ^ 1]++;
        }
    }
    return total;
}

/* w[0] is island 1. routes holds u, v, c for each route. Return the smallest total. */
long long least_bill(int n, const long long* w, int m, const int* routes) {
    int source = 0, sink = n + 1, out[64] = {0}, into[64] = {0};
    arcs = 0;
    for (int i = 0; i < n + 2; i++) first[i] = -1;
    for (int j = 0; j < m; j++) {
        out[routes[3 * j]]++;
        into[routes[3 * j + 1]]++;
        join(routes[3 * j], routes[3 * j + 1], 1, routes[3 * j + 2]);
    }
    long long shift = 10000000, total = 0;
    for (int i = 1; i <= n; i++) {
        long long before = out[i] + into[i];
        total += w[i - 1] * before * before;
        for (int t = 1; t <= out[i] + into[i]; t++) {
            long long now = before - 2 * t, last = now + 2;
            join(source, i, 1, w[i - 1] * (now * now - last * last) + shift);
        }
        if (into[i]) join(i, sink, into[i], 0);
    }
    return total + cheapest(n + 2, source, sink, m) - shift * m;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static long long w[64];
    static int routes[800];
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    for (int i = 0; i < 3 * m; i++) scanf("%d", &routes[i]);
    printf("%lld\n", least_bill(n, w, m, routes));
    return 0;
}
