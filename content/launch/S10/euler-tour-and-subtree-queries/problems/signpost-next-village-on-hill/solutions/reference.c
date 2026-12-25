#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// parent[v] is the upper village of v (v = 2..n). Query i is (from[i], to[i]). Write the villages into out.
void next_villages(int n, const int *parent, int q, const int *from, const int *to, int *out) {
    static int head[50005], nxt[50005], order[50005], stack[50005], tin[50005], size[50005];
    static int start[50005], count[50005], down[50005];
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int top = 0, len = 0;
    stack[top++] = 1;
    while (top > 0) {
        int v = stack[--top];
        tin[v] = len;
        order[len++] = v;
        size[v] = 1;
        for (int c = head[v]; c != 0; c = nxt[c]) stack[top++] = c;
    }
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    for (int v = 2; v <= n; v++) start[parent[v] + 1]++;
    for (int v = 1; v <= n; v++) start[v + 1] += start[v];
    for (int i = 1; i < n; i++) {
        int p = parent[order[i]];
        down[start[p] + count[p]++] = order[i];
    }
    for (int i = 0; i < q; i++) {
        int u = from[i], t = to[i];
        if (u == t) {
            out[i] = u;
        } else if (!(tin[u] < tin[t] && tin[t] < tin[u] + size[u])) {
            out[i] = parent[u];
        } else {
            int low = start[u], high = start[u + 1] - 1;
            while (low < high) {
                int mid = (low + high + 1) / 2;
                if (tin[down[mid]] <= tin[t]) low = mid;
                else high = mid - 1;
            }
            out[i] = down[low];
        }
    }
}

int main(void) {
    static int parent[50005], from[50005], to[50005], out[50005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int i = 0; i < q; i++) if (scanf("%d %d", &from[i], &to[i]) != 2) return 0;
    next_villages(n, parent, q, from, to, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
