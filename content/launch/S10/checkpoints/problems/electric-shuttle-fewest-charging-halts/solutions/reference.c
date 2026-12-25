#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[15][30001], jump[15][30001], depth[30001];
static long long dist[30001];
/* parent[i] and length[i] describe the road above stop i, for i = 2..n. Trip t goes from from[t] to to[t]. */
void charge_counts(int n, long long r, const int* parent, const long long* length, int q, const int* from, const int* to, int* answers) {
    for (int i = 1; i <= n; i++) {
        up[0][i] = i == 1 ? 1 : parent[i];
        depth[i] = i == 1 ? 0 : depth[parent[i]] + 1;
        dist[i] = i == 1 ? 0 : dist[parent[i]] + length[i];
    }
    for (int j = 1; j < 15; j++)
        for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
    for (int v = 1; v <= n; v++) {
        int u = v;
        for (int j = 14; j >= 0; j--)
            if (dist[v] - dist[up[j][u]] <= r) u = up[j][u];
        jump[0][v] = u;
    }
    for (int j = 1; j < 15; j++)
        for (int i = 1; i <= n; i++) jump[j][i] = jump[j - 1][jump[j - 1][i]];
    for (int t = 0; t < q; t++) {
        int x = from[t], y = to[t];
        if (depth[x] < depth[y]) {
            x = to[t];
            y = from[t];
        }
        for (int j = 14; j >= 0; j--)
            if (depth[x] - (1 << j) >= depth[y]) x = up[j][x];
        for (int j = 14; j >= 0; j--)
            if (up[j][x] != up[j][y]) {
                x = up[j][x];
                y = up[j][y];
            }
        int top = x == y ? x : up[0][x];
        long long low = dist[top];
        int drives = 0, ends[2] = {from[t], to[t]};
        for (int k = 0; k < 2; k++)
            for (int j = 14; j >= 0; j--)
                if (dist[jump[j][ends[k]]] > low) {
                    ends[k] = jump[j][ends[k]];
                    drives += 1 << j;
                }
        long long rest = dist[ends[0]] + dist[ends[1]] - 2 * low;
        if (rest > 0) drives += rest <= r ? 1 : 2;
        answers[t] = drives > 1 ? drives - 1 : 0;
    }
}

int main(void) {
    int n, q;
    long long r;
    if (scanf("%d %d %lld", &n, &q, &r) != 3) return 0;
    static int parent[30001], from[25000], to[25000], answers[25000];
    static long long length[30001];
    for (int i = 2; i <= n; i++) scanf("%d %lld", &parent[i], &length[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &from[i], &to[i]);
    charge_counts(n, r, parent, length, q, from, to, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
