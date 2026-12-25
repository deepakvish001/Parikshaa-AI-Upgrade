#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int link_to[35001];

static int find_group(int x) {
    while (link_to[x] != x) x = link_to[x] = link_to[link_to[x]];
    return x;
}
/* Old cable i joins cu[i], cv[i] (a tree); new cable j joins au[j], av[j]. Write the count after cable j into out[j]. */
void critical_rooms(int n, const int* cu, const int* cv, int q, const int* au, const int* av, int* out) {
    static int first[35001], nxt[70000], to[70000], groups[35001], depth[35001], order[35001], top[35001], jump[16][35001];
    int c = 0;
    for (int x = 1; x <= n; x++) first[x] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[c] = cv[i];
        nxt[c] = first[cu[i]];
        first[cu[i]] = c++;
        to[c] = cu[i];
        nxt[c] = first[cv[i]];
        first[cv[i]] = c++;
        groups[cu[i]]++;
        groups[cv[i]]++;
    }
    for (int k = 0; k < 16; k++) jump[k][1] = 1;
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int x = order[i];
        for (int e = first[x]; e >= 0; e = nxt[e]) {
            int y = to[e];
            if (y == jump[0][x]) continue;
            depth[y] = depth[x] + 1;
            jump[0][y] = x;
            top[y] = x;
            for (int k = 1; k < 16; k++) jump[k][y] = jump[k - 1][jump[k - 1][y]];
            order[size++] = y;
        }
    }
    int critical = 0;
    for (int x = 1; x <= n; x++) {
        link_to[x] = x;
        if (groups[x] > 1) critical++;
    }
    for (int j = 0; j < q; j++) {
        int u = au[j], v = av[j], x = u, y = v;
        if (depth[x] < depth[y]) {
            x = v;
            y = u;
        }
        int gap = depth[x] - depth[y];
        for (int k = 0; k < 16; k++)
            if (gap >> k & 1) x = jump[k][x];
        if (x != y) {
            for (int k = 15; k >= 0; k--)
                if (jump[k][x] != jump[k][y]) {
                    x = jump[k][x];
                    y = jump[k][y];
                }
            x = jump[0][x];
        }
        int meet = x, ends[2] = {u, v};
        for (int s = 0; s < 2; s++) {
            if (ends[s] == meet) continue;
            int group = find_group(ends[s]);
            while (depth[top[group]] > depth[meet]) {
                int room = top[group], above = find_group(room);
                link_to[group] = above;
                group = above;
                if (--groups[room] == 1) critical--;
            }
        }
        if (u != meet && v != meet) {
            int a = find_group(u), b = find_group(v);
            if (a != b) {
                if (depth[top[a]] < depth[top[b]]) {
                    int t = a;
                    a = b;
                    b = t;
                }
                link_to[a] = b;
                if (--groups[meet] == 1) critical--;
            }
        }
        out[j] = critical;
    }
}

int main(void) {
    static int cu[35000], cv[35000], au[35000], av[35000], out[35000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &cu[i], &cv[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &au[i], &av[i]);
    critical_rooms(n, cu, cv, q, au, av, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
