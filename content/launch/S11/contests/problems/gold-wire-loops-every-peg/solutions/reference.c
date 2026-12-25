#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int to, room, cost; } Edge;
static Edge edges[4000];
static int next_edge[4000], head[405], edge_count;
static void add(int u, int v, int room, int cost) {
    edges[edge_count] = (Edge){v, room, cost};
    next_edge[edge_count] = head[u];
    head[u] = edge_count++;
    edges[edge_count] = (Edge){u, 0, -cost};
    next_edge[edge_count] = head[v];
    head[v] = edge_count++;
}
/* board[r] is row r; across[r * (C - 1) + c] and down[r * C + c] are the prices. Returns the smallest price or -1. */
int cheapest_wire(int R, int C, char board[][24], const int* across, const int* down) {
    int source = R * C, sink = R * C + 1, V = R * C + 2;
    for (int v = 0; v < V; v++) head[v] = -1;
    edge_count = 0;
    int dark = 0, light = 0;
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++) {
            if (board[r][c] == '#') continue;
            int cell = r * C + c;
            if ((r + c) % 2) {
                light++;
                add(cell, sink, 2, 0);
                continue;
            }
            dark++;
            add(source, cell, 2, 0);
            if (r > 0 && board[r - 1][c] == '.') add(cell, cell - C, 1, down[(r - 1) * C + c]);
            if (r + 1 < R && board[r + 1][c] == '.') add(cell, cell + C, 1, down[r * C + c]);
            if (c > 0 && board[r][c - 1] == '.') add(cell, cell - 1, 1, across[r * (C - 1) + c - 1]);
            if (c + 1 < C && board[r][c + 1] == '.') add(cell, cell + 1, 1, across[r * (C - 1) + c]);
        }
    if (dark != light) return -1;
    static int potential[405], far[405], back[405], done[405];
    for (int v = 0; v < V; v++) potential[v] = 0;
    int total = 0;
    for (int unit = 0; unit < 2 * dark; unit++) {
        for (int v = 0; v < V; v++) {
            far[v] = 1000000000;
            done[v] = 0;
        }
        far[source] = 0;
        for (;;) {
            int u = -1;
            for (int v = 0; v < V; v++)
                if (!done[v] && far[v] != 1000000000 && (u < 0 || far[v] < far[u])) u = v;
            if (u < 0) break;
            done[u] = 1;
            for (int e = head[u]; e >= 0; e = next_edge[e]) {
                if (!edges[e].room) continue;
                int to = edges[e].to;
                int now = far[u] + edges[e].cost + potential[u] - potential[to];
                if (now < far[to]) {
                    far[to] = now;
                    back[to] = e;
                }
            }
        }
        if (far[sink] == 1000000000) return -1;
        for (int v = 0; v < V; v++)
            if (far[v] != 1000000000) potential[v] += far[v];
        total += potential[sink];
        for (int v = sink; v != source; v = edges[back[v] ^ 1].to) {
            edges[back[v]].room--;
            edges[back[v] ^ 1].room++;
        }
    }
    return total;
}

int main(void) {
    int R, C;
    if (scanf("%d %d", &R, &C) != 2) return 0;
    static char board[24][24];
    static int across[400], down[400];
    for (int r = 0; r < R; r++) scanf("%23s", board[r]);
    for (int i = 0; i < R * (C - 1); i++) scanf("%d", &across[i]);
    for (int i = 0; i < (R - 1) * C; i++) scanf("%d", &down[i]);
    printf("%d\n", cheapest_wire(R, C, board, across, down));
    return 0;
}
