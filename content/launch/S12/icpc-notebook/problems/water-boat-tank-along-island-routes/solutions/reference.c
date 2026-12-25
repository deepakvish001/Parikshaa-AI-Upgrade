#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long a, lo, hi; } Step;
static long long clampTo(long long x, long long lo, long long hi) { return x < lo ? lo : x > hi ? hi : x; }

static Step joinSteps(Step f, Step g) {
    Step r = {f.a + g.a, clampTo(f.lo + g.a, g.lo, g.hi), clampTo(f.hi + g.a, g.lo, g.hi)};
    return r;
}

static void change(Step* up, Step* down, int k, long long x, long long C) {
    Step s = {x, 0, C};
    up[k] = down[k] = s;
    for (k /= 2; k; k /= 2) {
        down[k] = joinSteps(down[2 * k], down[2 * k + 1]);
        up[k] = joinSteps(up[2 * k + 1], up[2 * k]);
    }
}

static int pieces(int left, int right, int size, int* out) {
    int last[64], m = 0, k = 0;
    for (left += size, right += size + 1; left < right; left /= 2, right /= 2) {
        if (left & 1) out[m++] = left++;
        if (right & 1) last[k++] = --right;
    }
    while (k) out[m++] = last[--k];
    return m;
}

/* d[0] is island 1. ops holds 4 numbers a row: 1 u v w, or 2 i x 0. Returns the number of answers. */
int tank_levels(int n, long long C, const long long* d, const int* routes, int q, const long long* ops, long long* answers) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 2 * (n - 1); i++) start[routes[i]]++;
    for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
    for (int i = 0; i < n - 1; i++) {
        to[--start[routes[2 * i]]] = routes[2 * i + 1];
        to[--start[routes[2 * i + 1]]] = routes[2 * i];
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* weight = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    order[0] = 1;
    for (int k = 0, tail = 1; k < n; k++) {
        int x = order[k];
        for (int e = start[x]; e < start[x + 1]; e++) {
            int y = to[e];
            if (y != parent[x]) { parent[y] = x; depth[y] = depth[x] + 1; order[tail++] = y; }
        }
    }
    for (int k = n - 1; k > 0; k--) {
        int x = order[k], p = parent[x];
        weight[x] += 1;
        weight[p] += weight[x];
        if (!heavy[p] || weight[x] > weight[heavy[p]]) heavy[p] = x;
    }
    int now = 0;
    for (int k = 0; k < n; k++) {
        int x = order[k];
        if (head[x]) continue;
        for (int y = x; y; y = heavy[y]) { head[y] = x; place[y] = now++; }
    }
    int size = 1;
    while (size < n) size *= 2;
    Step* up = (Step*)malloc(2 * size * sizeof(Step));
    Step* down = (Step*)malloc(2 * size * sizeof(Step));
    Step same = {0, 0, C};
    for (int k = 0; k < 2 * size; k++) up[k] = down[k] = same;
    for (int i = 1; i <= n; i++) change(up, down, size + place[i], d[i - 1], C);
    int count_out = 0, nodes[128];
    static int rise[80][2], fall[80][2];
    for (int t = 0; t < q; t++) {
        const long long* op = ops + 4 * t;
        if (op[0] == 2) { change(up, down, size + place[op[1]], op[2], C); continue; }
        int u = (int)op[1], v = (int)op[2], a = 0, b = 0;
        long long w = op[3];
        while (head[u] != head[v]) {
            if (depth[head[u]] >= depth[head[v]]) {
                rise[a][0] = place[head[u]]; rise[a][1] = place[u]; a++;
                u = parent[head[u]];
            } else {
                fall[b][0] = place[head[v]]; fall[b][1] = place[v]; b++;
                v = parent[head[v]];
            }
        }
        if (depth[u] >= depth[v]) { rise[a][0] = place[v]; rise[a][1] = place[u]; a++; }
        else { fall[b][0] = place[u]; fall[b][1] = place[v]; b++; }
        for (int i = 0; i < a; i++) {
            int m = pieces(rise[i][0], rise[i][1], size, nodes);
            for (int k = m - 1; k >= 0; k--) w = clampTo(w + up[nodes[k]].a, up[nodes[k]].lo, up[nodes[k]].hi);
        }
        for (int i = b - 1; i >= 0; i--) {
            int m = pieces(fall[i][0], fall[i][1], size, nodes);
            for (int k = 0; k < m; k++) w = clampTo(w + down[nodes[k]].a, down[nodes[k]].lo, down[nodes[k]].hi);
        }
        answers[count_out++] = w;
    }
    return count_out;
}

int main(void) {
    int n, q;
    long long C;
    if (scanf("%d %d %lld", &n, &q, &C) != 3) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    int* routes = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 2 * (n - 1); i++) scanf("%d", &routes[i]);
    long long* ops = (long long*)calloc(4 * q, sizeof(long long));
    for (int t = 0; t < q; t++) {
        long long* op = ops + 4 * t;
        scanf("%lld %lld %lld", &op[0], &op[1], &op[2]);
        if (op[0] == 1) scanf("%lld", &op[3]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int m = tank_levels(n, C, d, routes, q, ops, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    return 0;
}
