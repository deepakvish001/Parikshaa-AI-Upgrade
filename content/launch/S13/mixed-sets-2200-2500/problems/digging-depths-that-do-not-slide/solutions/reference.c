#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[1200], turn[1200], level[1200], queue[1200], after[60000], to[60000], links = 0;
static long long room[60000];

static void half(int u, int v, long long size) {
    to[links] = v;
    room[links] = size;
    after[links] = head[u];
    head[u] = links++;
}

static void link_up(int u, int v, long long size) {
    half(u, v, size);
    half(v, u, 0);
}

static long long push(int u, int sink, long long limit) {
    if (u == sink) return limit;
    long long sent = 0;
    for (; turn[u] >= 0; turn[u] = after[turn[u]]) {
        int e = turn[u], v = to[e];
        if (room[e] == 0 || level[v] != level[u] + 1) continue;
        long long got = push(v, sink, limit - sent < room[e] ? limit - sent : room[e]);
        room[e] -= got;
        room[e ^ 1] += got;
        sent += got;
        if (sent == limit) return sent;
    }
    return sent;
}

static long long flow(int nodes, int source, int sink) {
    long long total = 0;
    while (1) {
        memset(level, -1, sizeof level);
        level[source] = 0;
        int size = 0;
        queue[size++] = source;
        for (int h = 0; h < size; h++) {
            for (int e = head[queue[h]]; e >= 0; e = after[e]) {
                if (room[e] && level[to[e]] < 0) {
                    level[to[e]] = level[queue[h]] + 1;
                    queue[size++] = to[e];
                }
            }
        }
        if (level[sink] < 0) return total;
        for (int u = 0; u < nodes; u++) turn[u] = head[u];
        total += push(source, sink, 1000000000000000LL);
    }
}

/* gain[i * (K + 1) + d] for square i = row * C + column and depth d = 0..K; it is 0 for d = 0. */
long long best_dig(int R, int C, int K, int T, long long P, const long long* gain) {
    int source = R * C * K, sink = source + 1;
    const int side[4][2] = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
    long long total = 0;
    memset(head, -1, sizeof head);
    for (int i = 0; i < R * C; i++) {
        int dark = (i / C + i % C) % 2 == 0;
        const long long* g = gain + i * (K + 1);
        long long top = 0;
        for (int d = 0; d <= K; d++) top = g[d] > top ? g[d] : top;
        total += top;
        for (int d = 0; d <= K; d++) {
            /* the node i * K + x - 1 says "depth is at least x", for x = 1..K */
            int low = i * K + d - 1;
            if (dark) link_up(d == 0 ? source : low, d == K ? sink : low + 1, top - g[d]);
            else link_up(d == K ? source : low + 1, d == 0 ? sink : low, top - g[d]);
        }
        if (!dark) continue;
        for (int s = 0; s < 4; s++) {
            int row = i / C + side[s][0], column = i % C + side[s][1], j = row * C + column;
            if (row < 0 || row >= R || column < 0 || column >= C) continue;
            for (int x = T + 1 - K; x <= K; x++) {
                int y = T + 1 - x; /* one unit is paid when depth i >= x and depth j >= y */
                link_up(x <= 0 ? source : i * K + x - 1, y <= 0 ? sink : j * K + y - 1, P);
            }
        }
    }
    return total - flow(source + 2, source, sink);
}

int main(void) {
    int R, C, K, T;
    long long P;
    if (scanf("%d %d %d %d %lld", &R, &C, &K, &T, &P) != 5) return 0;
    long long* gain = (long long*)calloc(R * C * (K + 1), sizeof(long long));
    for (int i = 0; i < R * C; i++) {
        for (int d = 1; d <= K; d++) scanf("%lld", &gain[i * (K + 1) + d]);
    }
    printf("%lld\n", best_dig(R, C, K, T, P, gain));
    free(gain);
    return 0;
}
