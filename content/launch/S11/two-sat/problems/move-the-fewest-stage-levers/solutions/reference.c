#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* now: string of 0 and 1. Rule i is (u[i], v[i]). Writes the levers to move into out, returns how many. */
int smallest_change(int n, const char* now, int m, const int* u, const int* v, int* out) {
    static int head[50000], next_[60000], to[60000], pa[60000], pb[60000];
    static int index_[50000], low[50000], group[50000], st[50000], path[50000], edge[50000], size_[50000], least[50000];
    static char spoiled[50000];
    int edges = 0, pairs = 0, clock_ = 0, top = 0, depth = 0, groups = 0;
    for (int i = 0; i < n; i++) head[i] = -1, group[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = abs(u[i]) - 1, b = abs(v[i]) - 1;
        int first = (u[i] > 0) == (now[a] == '1');
        int second = (v[i] > 0) == (now[b] == '1');
        if (first && second) {
            pa[pairs] = a;
            pb[pairs++] = b;
        } else {
            int from = first ? a : b;
            to[edges] = first ? b : a;
            next_[edges] = head[from];
            head[from] = edges++;
        }
    }
    for (int i = 0; i < n; i++) edge[i] = head[i];
    for (int root = 0; root < n; root++) {
        if (index_[root]) continue;
        path[depth++] = root;
        while (depth > 0) {
            int x = path[depth - 1];
            if (!index_[x]) {
                index_[x] = low[x] = ++clock_;
                st[top++] = x;
            }
            if (edge[x] >= 0) {
                int y = to[edge[x]];
                edge[x] = next_[edge[x]];
                if (!index_[y]) path[depth++] = y;
                else if (group[y] < 0 && index_[y] < low[x]) low[x] = index_[y];
                continue;
            }
            depth--;
            if (depth > 0 && low[x] < low[path[depth - 1]]) low[path[depth - 1]] = low[x];
            if (low[x] == index_[x]) {
                int y;
                least[groups] = n;
                do {
                    y = st[--top];
                    group[y] = groups;
                    size_[groups]++;
                    if (y < least[groups]) least[groups] = y;
                } while (y != x);
                groups++;
            }
        }
    }
    for (int x = 0; x < n; x++)
        for (int e = head[x]; e >= 0; e = next_[e])
            if (group[x] != group[to[e]]) spoiled[group[x]] = 1;
    for (int i = 0; i < pairs; i++)
        if (group[pa[i]] == group[pb[i]]) spoiled[group[pa[i]]] = 1;
    int best = -1;
    for (int g = 0; g < groups; g++)
        if (!spoiled[g] && (best < 0 || size_[g] < size_[best] || (size_[g] == size_[best] && least[g] < least[best]))) best = g;
    int used = 0;
    for (int x = 0; x < n; x++)
        if (group[x] == best) out[used++] = x + 1;
    return used;
}

int main(void) {
    static char now[50005];
    static int u[60000], v[60000], out[50000];
    int n, m;
    if (scanf("%d %d %50000s", &n, &m, now) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int k = smallest_change(n, now, m, u, v, out);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%s%d", i ? " " : "", out[i]);
    if (k) printf("\n");
    return 0;
}
