#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Corridor i joins u[i] and v[i]. Writes m characters > or < into way as a string. */
void orient_corridors(int n, int m, const int* u, const int* v, char* way) {
    static int head[60001], next_[240000], id[240000], cross[120000], degree[60001];
    static char used[120000];
    int slots = 0, edges = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (; edges < m; edges++) {
        int ends[2] = {u[edges], v[edges]};
        cross[edges] = ends[0] ^ ends[1];
        for (int k = 0; k < 2; k++) {
            id[slots] = edges;
            next_[slots] = head[ends[k]];
            head[ends[k]] = slots++;
            degree[ends[k]]++;
        }
    }
    for (int door = 1; door <= n; door++) {
        if (degree[door] % 2 == 0) continue;
        cross[edges] = door;
        int ends[2] = {0, door};
        for (int k = 0; k < 2; k++) {
            id[slots] = edges;
            next_[slots] = head[ends[k]];
            head[ends[k]] = slots++;
        }
        edges++;
    }
    for (int start = 0; start <= n; start++) {
        int x = start;
        while (1) {
            while (head[x] >= 0 && used[id[head[x]]]) head[x] = next_[head[x]];
            if (head[x] < 0) break;
            int e = id[head[x]];
            used[e] = 1;
            if (e < m) way[e] = x == u[e] ? '>' : '<';
            x ^= cross[e];
        }
    }
    way[m] = 0;
}

int main(void) {
    static int u[60000], v[60000];
    static char way[60005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    orient_corridors(n, m, u, v, way);
    puts(way);
    return 0;
}
