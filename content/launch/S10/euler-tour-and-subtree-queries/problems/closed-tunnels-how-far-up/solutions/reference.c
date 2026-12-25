#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int tree[50005], tin[50005];

// parent[v] for v = 2..n; event i is (kind[i], at[i]). Write the answers into out and return how many.
int highest_reach(int n, const int *parent, int q, const int *kind, const int *at, int *out) {
    static int head[50005], nxt[50005], order[50005], stack[50005], size[50005], up[16][50005];
    static char shut[50005];
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int top = 0, len = 0;
    stack[top++] = 1;
    while (top > 0) {
        int v = stack[--top];
        order[len++] = v;
        tin[v] = len;
        size[v] = 1;
        for (int c = head[v]; c != 0; c = nxt[c]) stack[top++] = c;
    }
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    for (int v = 1; v <= n; v++) up[0][v] = v == 1 ? 1 : parent[v];
    for (int j = 1; j < 16; j++)
        for (int v = 1; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    int count = 0;
    for (int e = 0; e < q; e++) {
        int v = at[e];
        if (kind[e] == 1) {
            shut[v] ^= 1;
            int step = shut[v] ? 1 : -1;
            for (int i = tin[v]; i <= n; i += i & -i) tree[i] += step;
            for (int i = tin[v] + size[v]; i <= n; i += i & -i) tree[i] -= step;
            continue;
        }
        int here = 0;
        for (int i = tin[v]; i > 0; i &= i - 1) here += tree[i];
        for (int j = 15; j >= 0; j--) {
            int a = up[j][v], sum = 0;
            for (int i = tin[a]; i > 0; i &= i - 1) sum += tree[i];
            if (sum == here) v = a;
        }
        out[count++] = v;
    }
    return count;
}

int main(void) {
    static int parent[50005], kind[50005], at[50005], out[50005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int i = 0; i < q; i++) if (scanf("%d %d", &kind[i], &at[i]) != 2) return 0;
    int count = highest_reach(n, parent, q, kind, at, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
