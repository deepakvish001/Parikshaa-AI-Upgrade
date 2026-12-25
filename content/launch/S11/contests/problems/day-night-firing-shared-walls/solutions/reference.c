#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int to[20000], next_arc[20000], head[1000], level[1000], start[1000], arcs, sink_node, node_count;
static long long cap[20000];

static void one_arc(int u, int v, long long c) {
    to[arcs] = v;
    cap[arcs] = c;
    next_arc[arcs] = head[u];
    head[u] = arcs++;
}

static void add_link(int u, int v, long long forward, long long backward) {
    one_arc(u, v, forward);
    one_arc(v, u, backward);
}

static long long push_from(int u, long long most) {
    if (u == sink_node) return most;
    for (; start[u] >= 0; start[u] = next_arc[start[u]]) {
        int e = start[u];
        int v = to[e];
        if (cap[e] > 0 && level[v] == level[u] + 1) {
            long long got = push_from(v, most < cap[e] ? most : cap[e]);
            if (got > 0) {
                cap[e] -= got;
                cap[e ^ 1] += got;
                return got;
            }
        }
    }
    level[u] = -1;
    return 0;
}

static long long max_flow(int source) {
    long long total = 0;
    while (1) {
        int queue[1000], size = 1;
        for (int u = 0; u < node_count; u++) level[u] = -1;
        level[source] = 0;
        queue[0] = source;
        for (int h = 0; h < size; h++) {
            int u = queue[h];
            for (int e = head[u]; e >= 0; e = next_arc[e]) {
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[u] + 1;
                    queue[size++] = to[e];
                }
            }
        }
        if (level[sink_node] < 0) return total;
        for (int u = 0; u < node_count; u++) start[u] = head[u];
        long long got;
        while ((got = push_from(source, 1LL << 60)) > 0) total += got;
    }
}

/* Every table is flat, row by row: day and night have R*C numbers, right R*(C-1), down (R-1)*C, corner (R-1)*(C-1). */
long long cheapest_plan(int R, int C, const int* day, const int* night, const int* right, const int* down, const int* corner) {
    node_count = R * C + 2;
    int source = R * C;
    sink_node = R * C + 1;
    arcs = 0;
    for (int u = 0; u < node_count; u++) head[u] = -1;
    long long base = 0;
    for (int i = 0; i < R; i++) {
        for (int j = 0; j < C; j++) {
            int v = i * C + j;
            long long zero = day[v], other = night[v];
            if ((i + j) % 2) {
                zero = night[v];
                other = day[v];
            }
            long long low = zero < other ? zero : other;
            base += low;
            if (other > low) add_link(source, v, other - low, 0);
            if (zero > low) add_link(v, sink_node, zero - low, 0);
            if (j + 1 < C) add_link(v, v + 1, right[i * (C - 1) + j], right[i * (C - 1) + j]);
            if (i + 1 < R) add_link(v, v + C, down[v], down[v]);
            if (i + 1 < R && j + 1 < C) {
                long long w = corner[i * (C - 1) + j];
                add_link(v, v + C + 1, w, w);
                add_link(v + 1, v + C, w, w);
            }
        }
    }
    return base + max_flow(source);
}

int main(void) {
    int R, C;
    if (scanf("%d %d", &R, &C) != 2) return 0;
    static int tables[5][900];
    int sizes[5] = {R * C, R * C, R * (C - 1), (R - 1) * C, (R - 1) * (C - 1)};
    for (int t = 0; t < 5; t++)
        for (int i = 0; i < sizes[t]; i++) scanf("%d", &tables[t][i]);
    printf("%lld\n", cheapest_plan(R, C, tables[0], tables[1], tables[2], tables[3], tables[4]));
    return 0;
}
