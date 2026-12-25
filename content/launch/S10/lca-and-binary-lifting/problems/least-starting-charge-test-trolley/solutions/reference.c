#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[17][40005];
static long long total[17][40005], lowest[17][40005], highest[17][40005];
static int depth_of[40005];
static int levels;

static int meet(int a, int b) {
    if (depth_of[a] < depth_of[b]) { int t = a; a = b; b = t; }
    int d = depth_of[a] - depth_of[b];
    for (int k = 0; k < levels; k++)
        if (d >> k & 1) a = up[k][a];
    if (a == b) return a;
    for (int k = levels - 1; k >= 0; k--)
        if (up[k][a] != up[k][b]) {
            a = up[k][a];
            b = up[k][b];
        }
    return up[0][a];
}

struct piece {
    long long sum, low, high;
};

static struct piece climb(int x, int steps) {
    struct piece p = {0, 0, 0};
    for (int k = 0; k < levels; k++)
        if (steps >> k & 1) {
            if (p.sum + lowest[k][x] < p.low) p.low = p.sum + lowest[k][x];
            if (p.sum + highest[k][x] > p.high) p.high = p.sum + highest[k][x];
            p.sum += total[k][x];
            x = up[k][x];
        }
    return p;
}

static void build(int n, const int* parent, const int* change) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        total[0][i] = change[i];
        lowest[0][i] = change[i] < 0 ? change[i] : 0;
        highest[0][i] = change[i] > 0 ? change[i] : 0;
        depth_of[i] = depth_of[parent[i]] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) {
            int mid = up[k - 1][i];
            long long s = total[k - 1][i];
            long long low = s + lowest[k - 1][mid], high = s + highest[k - 1][mid];
            up[k][i] = up[k - 1][mid];
            total[k][i] = s + total[k - 1][mid];
            lowest[k][i] = low < lowest[k - 1][i] ? low : lowest[k - 1][i];
            highest[k][i] = high > highest[k - 1][i] ? high : highest[k - 1][i];
        }
}

/* The smallest starting charge from u to v. build(n, parent, change) has been called once. */
long long start_charge(int u, int v) {
    int top = meet(u, v);
    struct piece first = climb(u, depth_of[u] - depth_of[top]);
    struct piece second = climb(v, depth_of[v] - depth_of[top]);
    long long down = first.sum + second.sum - second.high;
    long long worst = down < first.low ? down : first.low;
    return -worst;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[40005], change[40005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &change[i]);
    build(n, parent, change);
    for (int t = 0; t < q; t++) {
        int u, v;
        scanf("%d %d", &u, &v);
        printf("%lld\n", start_charge(u, v));
    }
    return 0;
}
