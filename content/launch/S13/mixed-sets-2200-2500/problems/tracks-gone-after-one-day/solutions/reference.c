#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* track i joins x[i] and y[i] */
long long flexible_pairs(int n, int m, const int* x, const int* y) {
    enum { N = 50005, M = 70005 };
    static int head[N], after[2 * M], seen[N], low[N], depth[N], parent[N], came[N], top[N], order[N], stack[N];
    static int part[N], group[N];
    static char turns[N], odd[N];
    static long long all_size[N], even_size[N];
    int count = 0;
    for (int v = 0; v <= n; v++) head[v] = came[v] = -1;
    for (int i = 0; i < m; i++) {
        after[2 * i] = head[x[i]];
        head[x[i]] = 2 * i;
        after[2 * i + 1] = head[y[i]];
        head[y[i]] = 2 * i + 1;
    }
    for (int root = 1; root <= n; root++) {
        if (seen[root]) continue;
        order[count++] = root;
        seen[root] = low[root] = count;
        top[root] = root;
        int size = 0;
        stack[size++] = root;
        while (size > 0) {
            int v = stack[size - 1], e = head[v];
            if (e < 0) {
                size--;
                if (low[v] < low[parent[v]]) low[parent[v]] = low[v];
                continue;
            }
            head[v] = after[e];
            int i = e / 2, w = e % 2 == 0 ? y[i] : x[i];
            if (i == came[v]) continue;
            if (seen[w] == 0) {
                order[count++] = w;
                seen[w] = low[w] = count;
                parent[w] = v;
                came[w] = i;
                top[w] = root;
                depth[w] = depth[v] + 1;
                stack[size++] = w;
            } else {
                if (seen[w] < low[v]) low[v] = seen[w];
                if ((depth[v] - depth[w]) % 2 == 0) turns[v] = 1;
            }
        }
    }
    for (int t = 0; t < n; t++) {
        int v = order[t];
        part[v] = low[v] == seen[v] ? v : part[parent[v]];
        if (turns[v]) odd[part[v]] = 1;
    }
    for (int t = 0; t < n; t++) {
        int v = order[t], p = parent[v];
        all_size[top[v]]++;
        if (odd[part[v]]) continue;
        group[v] = p != 0 && !odd[part[p]] ? group[p] : v;
        even_size[group[v]]++;
    }
    long long answer = 0;
    for (int v = 1; v <= n; v++) answer += all_size[v] * (all_size[v] - 1) / 2 - even_size[v] * (even_size[v] - 1) / 2;
    return answer;
}

int main(void) {
    static int x[70005], y[70005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", flexible_pairs(n, m, x, y));
    return 0;
}
