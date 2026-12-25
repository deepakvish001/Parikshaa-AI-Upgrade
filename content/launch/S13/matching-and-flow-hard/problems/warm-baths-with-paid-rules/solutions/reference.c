#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int to_of[1200], link_of[1200], first_of[70], edges;
static long long room_of[1200], price_of[1200];

static void half(int x, int y, long long cap, long long cost) {
    to_of[edges] = y;
    room_of[edges] = cap;
    price_of[edges] = cost;
    link_of[edges] = first_of[x];
    first_of[x] = edges++;
}

static void join_nodes(int x, int y, long long cap, long long cost) {
    half(x, y, cap, cost);
    half(y, x, 0, -cost);
}

/* rules[r] is {i, j, c, p} with baths numbered from 1. Return the smallest cost. */
long long cheapest_setting(int n, const long long* a, const long long* u, const long long* d, int m, long long (*rules)[4]) {
    int start = n + 1, end = n + 2, nodes = n + 3;
    for (int x = 0; x < nodes; x++) first_of[x] = -1;
    for (int i = 0; i < n; i++) {
        join_nodes(i + 1, 0, u[i], 0);
        join_nodes(0, i + 1, d[i], 0);
    }
    long long total = 0, left = 0;
    long long extra[70] = {0}, high[70] = {0};
    for (int r = 0; r < m; r++) {
        int i = (int)rules[r][0], j = (int)rules[r][1];
        long long p = rules[r][3];
        long long value = a[i - 1] - a[j - 1] - rules[r][2];
        if (value > 0) {
            total += value * p;
            extra[j] += p;
            extra[i] -= p;
            join_nodes(j, i, p, value);
        } else {
            join_nodes(i, j, p, -value);
        }
    }
    for (int x = 0; x <= n; x++) {
        if (extra[x] > 0) {
            join_nodes(start, x, extra[x], 0);
            left += extra[x];
        } else if (extra[x] < 0) {
            join_nodes(x, end, -extra[x], 0);
        }
    }
    while (left > 0) {
        long long dist[70];
        int came[70], fixed[70];
        for (int x = 0; x < nodes; x++) {
            dist[x] = 1LL << 60;
            came[x] = -1;
            fixed[x] = 0;
        }
        dist[start] = 0;
        for (;;) {
            int x = -1;
            for (int y = 0; y < nodes; y++)
                if (!fixed[y] && dist[y] < (1LL << 60) && (x < 0 || dist[y] < dist[x])) x = y;
            if (x < 0) break;
            fixed[x] = 1;
            for (int e = first_of[x]; e >= 0; e = link_of[e]) {
                if (room_of[e] == 0) continue;
                int y = to_of[e];
                long long w = dist[x] + high[x] + price_of[e] - high[y];
                if (w < dist[y]) {
                    dist[y] = w;
                    came[y] = e;
                }
            }
        }
        for (int x = 0; x < nodes; x++) high[x] += dist[x] < dist[end] ? dist[x] : dist[end];
        long long push = left;
        for (int x = end; x != start; x = to_of[came[x] ^ 1])
            if (room_of[came[x]] < push) push = room_of[came[x]];
        for (int x = end; x != start; x = to_of[came[x] ^ 1]) {
            room_of[came[x]] -= push;
            room_of[came[x] ^ 1] += push;
        }
        left -= push;
        total -= push * (high[end] - high[start]);
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long a[60], u[60], d[60];
    static long long rules[300][4];
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &a[i], &u[i], &d[i]);
    for (int r = 0; r < m; r++)
        for (int x = 0; x < 4; x++) scanf("%lld", &rules[r][x]);
    printf("%lld\n", cheapest_setting(n, a, u, d, m, rules));
    return 0;
}
