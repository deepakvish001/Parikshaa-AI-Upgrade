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
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
