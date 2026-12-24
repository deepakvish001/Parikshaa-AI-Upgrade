#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* link i joins a[i] and b[i] with w[i] new bridges. Return the fewest new bridges, or -1. */
int fewest_bridges(int n, int m, const int* a, const int* b, const int* w, int x, int y, int z) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* cost = (int*)malloc((n + 1) * sizeof(int));
    int* total = (int*)calloc(n + 1, sizeof(int));
    int size = 4 * m + 8;
    int* ring = (int*)malloc(size * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = b[i]; nxt[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
        to[2 * i + 1] = a[i]; nxt[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
    }
    const int big = 1000000000;
    int friends[3] = {x, y, z};
    for (int f = 0; f < 3; f++) {
        for (int i = 0; i <= n; i++) cost[i] = big;
        cost[friends[f]] = 0;
        int front = 0, back = 1;
        ring[0] = friends[f];
        while (front != back) {
            int u = ring[front];
            front = (front + 1) % size;
            for (int e = head[u]; e >= 0; e = nxt[e]) {
                int v = to[e], step = w[e / 2];
                if (cost[u] + step < cost[v]) {
                    cost[v] = cost[u] + step;
                    if (step) {
                        ring[back] = v;
                        back = (back + 1) % size;
                    } else {
                        front = (front + size - 1) % size;
                        ring[front] = v;
                    }
                }
            }
        }
        for (int u = 1; u <= n; u++) {
            total[u] += cost[u];
            if (total[u] > big) total[u] = big;
        }
    }
    int best = big;
    for (int u = 1; u <= n; u++)
        if (total[u] < best) best = total[u];
    free(head); free(nxt); free(to); free(cost); free(total); free(ring);
    return best < big ? best : -1;
}

int main(void) {
    int n, m, x, y, z;
    if (scanf("%d %d %d %d %d", &n, &m, &x, &y, &z) != 5) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    printf("%d\n", fewest_bridges(n, m, a, b, w, x, y, z));
    free(a); free(b); free(w);
    return 0;
}
