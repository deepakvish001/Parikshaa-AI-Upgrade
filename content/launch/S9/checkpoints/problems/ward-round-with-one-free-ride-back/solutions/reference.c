#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Corridor i joins u[i] and v[i], for i = 0..n-2. */
int fewest_walks(int n, const int* u, const int* v, int m, const int* rooms) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    int* down = (int*)calloc(n + 1, sizeof(int));
    char* needed = (char*)calloc(n + 1, 1);
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to[++edges] = v[i];
        nxt[edges] = head[u[i]];
        head[u[i]] = edges;
        to[++edges] = u[i];
        nxt[edges] = head[v[i]];
        head[v[i]] = edges;
    }
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int room = order[i];
        for (int e = head[room]; e != 0; e = nxt[e])
            if (to[e] != parent[room]) {
                parent[to[e]] = room;
                order[size++] = to[e];
            }
    }
    for (int i = 0; i < m; i++) needed[rooms[i]] = 1;
    int used = 0, longest = 0;
    for (int i = n - 1; i > 0; i--) {
        int room = order[i];
        if (!needed[room]) continue;
        int up = parent[room];
        needed[up] = 1;
        used++;
        if (down[up] + down[room] + 1 > longest) longest = down[up] + down[room] + 1;
        if (down[room] + 1 > down[up]) down[up] = down[room] + 1;
    }
    free(head);
    free(nxt);
    free(to);
    free(parent);
    free(order);
    free(down);
    free(needed);
    return 2 * used - longest;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* rooms = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < m; i++) scanf("%d", &rooms[i]);
    printf("%d\n", fewest_walks(n, u, v, m, rooms));
    free(u);
    free(v);
    free(rooms);
    return 0;
}
