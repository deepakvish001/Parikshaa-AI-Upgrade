#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int depth[30005], up[16][30005];

static int climb(int node, int steps) {
    for (int j = 0; j < 16; j++)
        if (steps >> j & 1) node = up[j][node];
    return node;
}

static int meet(int a, int b) {
    if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
    a = climb(a, depth[a] - depth[b]);
    if (a == b) return a;
    for (int j = 15; j >= 0; j--)
        if (up[j][a] != up[j][b]) { a = up[j][a]; b = up[j][b]; }
    return up[0][a];
}

static int below(int node, int x) {
    return depth[node] >= depth[x] && climb(node, depth[node] - depth[x]) == x;
}

static int walk(int s, int t, int k) {
    int top = meet(s, t);
    int first = depth[s] - depth[top], length = first + depth[t] - depth[top];
    if (k > length) return -1;
    return k <= first ? climb(s, k) : climb(t, length - k);
}

/* plans holds q rows of x, a, b, u, v, k. Writes one pole (or -1) per plan into answers. */
void pole_after(int n, const int* parent, int q, int plans[][6], int* answers) {
    depth[1] = 0;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[parent[i]] + 1;
        up[0][i] = parent[i];
    }
    for (int j = 1; j < 16; j++)
        for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
    for (int i = 0; i < q; i++) {
        int x = plans[i][0], a = plans[i][1], b = plans[i][2];
        int u = plans[i][3], v = plans[i][4], k = plans[i][5];
        int side = below(u, x), answer = -1;
        if (side == below(v, x)) answer = walk(u, v, k);
        else if (below(a, x) != below(b, x)) {
            int near = a, far = b;
            if (below(a, x) != side) { near = b; far = a; }
            int first = depth[u] + depth[near] - 2 * depth[meet(u, near)];
            answer = k <= first ? walk(u, near, k) : walk(far, v, k - first - 1);
        }
        answers[i] = answer;
    }
}

int main(void) {
    static int parent[30005], plans[20005][6], answers[20005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 0; i < q; i++)
        for (int j = 0; j < 6; j++) scanf("%d", &plans[i][j]);
    pole_after(n, parent, q, plans, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
