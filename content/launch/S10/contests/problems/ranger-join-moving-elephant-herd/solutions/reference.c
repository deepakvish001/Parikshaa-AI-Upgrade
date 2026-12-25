#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int depth[40005], head[40005], sz[40005], heavy[40005];
static const int* up;

static int dist(int u, int v) {
    int total = depth[u] + depth[v];
    while (head[u] != head[v]) {
        if (depth[head[u]] < depth[head[v]]) {
            int t = u;
            u = v;
            v = t;
        }
        u = up[head[u]];
    }
    return total - 2 * (depth[u] < depth[v] ? depth[u] : depth[v]);
}

/* parent[i] is the camp that camp i is joined to. Question j is (a[j], b[j], c[j]). */
void first_meeting(int n, const int* parent, int q, const int* a, const int* b, const int* c, int* answers) {
    up = parent;
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
    for (int i = n; i >= 2; i--) {
        int p = parent[i];
        sz[i]++;
        sz[p] += sz[i];
        if (heavy[p] == 0 || sz[i] > sz[heavy[p]]) heavy[p] = i;
    }
    head[1] = 1;
    for (int i = 2; i <= n; i++) head[i] = heavy[parent[i]] == i ? head[parent[i]] : i;
    for (int j = 0; j < q; j++) {
        int x = dist(a[j], c[j]);
        answers[j] = dist(c[j], b[j]) <= dist(a[j], b[j]) ? (x + 1) / 2 : -1;
    }
}

int main(void) {
    static int parent[40005], a[30005], b[30005], c[30005], answers[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int j = 0; j < q; j++) scanf("%d %d %d", &a[j], &b[j], &c[j]);
    first_meeting(n, parent, q, a, b, c, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    return 0;
}
