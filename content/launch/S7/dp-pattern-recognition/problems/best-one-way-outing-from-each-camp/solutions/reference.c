#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* edges holds a, b, w for each trail, camps numbered from 0. Writes n scores into answer. */
void best_outings(int n, const int* v, int edges[][3], int* answer) {
    static int head[40000], nxt[80000], to[80000], len[80000];
    static int order[40000], parent[40000], cost[40000], first[40000], second[40000], up[40000];
    int m = 0;
    for (int u = 0; u < n; u++) head[u] = -1;
    for (int i = 0; i < n - 1; i++)
        for (int side = 0; side < 2; side++) {
            to[m] = edges[i][1 - side];
            len[m] = edges[i][2];
            nxt[m] = head[edges[i][side]];
            head[edges[i][side]] = m++;
        }
    parent[0] = -1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int u = order[i];
        for (int k = head[u]; k >= 0; k = nxt[k]) {
            int x = to[k];
            if (x != parent[u]) {
                parent[x] = u;
                cost[x] = len[k];
                order[size++] = x;
            }
        }
    }
    for (int i = n - 1; i > 0; i--) {
        int u = order[i], p = parent[u];
        int gain = v[u] + first[u] - cost[u];
        if (gain > first[p]) {
            second[p] = first[p];
            first[p] = gain;
        } else if (gain > second[p]) {
            second[p] = gain;
        }
    }
    for (int i = 1; i < n; i++) {
        int u = order[i], p = parent[u];
        int mine = v[u] + first[u] - cost[u];
        int other = mine == first[p] ? second[p] : first[p];
        int best = v[p] + (other > up[p] ? other : up[p]) - cost[u];
        up[u] = best > 0 ? best : 0;
    }
    for (int u = 0; u < n; u++) answer[u] = v[u] + (first[u] > up[u] ? first[u] : up[u]);
}

int main(void) {
    static int v[40000], edges[40000][3], answer[40000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    for (int i = 0; i < n - 1; i++) {
        scanf("%d %d %d", &edges[i][0], &edges[i][1], &edges[i][2]);
        edges[i][0]--;
        edges[i][1]--;
    }
    best_outings(n, v, edges, answer);
    for (int i = 0; i < n; i++) printf(i + 1 < n ? "%d " : "%d\n", answer[i]);
    return 0;
}
