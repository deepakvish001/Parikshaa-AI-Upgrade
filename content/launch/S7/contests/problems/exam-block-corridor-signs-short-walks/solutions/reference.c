#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Corridor i has its arrow from from[i] to to[i]. Returns the fewest repaints. */
int fewest_turns(int n, int k, const int* from, const int* to) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* end = (int*)malloc(2 * n * sizeof(int));
    int* turn = (int*)malloc(2 * n * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* way = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = -1;
    int m = 0;
    for (int i = 0; i < n - 1; i++) {
        end[m] = to[i];
        turn[m] = 0;
        next[m] = head[from[i]];
        head[from[i]] = m++;
        end[m] = from[i];
        turn[m] = 1;
        next[m] = head[to[i]];
        head[to[i]] = m++;
    }
    order[0] = 1;
    int got = 1;
    for (int i = 0; i < n; i++) {
        int u = order[i];
        for (int e = head[u]; e >= 0; e = next[e]) {
            int v = end[e];
            if (v != parent[u]) {
                parent[v] = u;
                way[v] = turn[e];
                order[got++] = v;
            }
        }
    }
    int size = k + 1;
    const int far = 1000000000;
    int* cost = (int*)calloc((size_t)(n + 1) * size, sizeof(int));
    int below[51], above[51];
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], u = parent[v];
        int low = far;
        for (int x = 0; x < size; x++) {
            below[x] = low;
            if (cost[v * size + x] < low) low = cost[v * size + x];
        }
        low = far;
        for (int x = size - 1; x >= 0; x--) {
            above[x] = low;
            if (cost[v * size + x] < low) low = cost[v * size + x];
        }
        for (int x = 0; x < size; x++) {
            int same = way[v] == 0 ? above[x] : below[x];
            int other = (way[v] == 0 ? below[x] : above[x]) + 1;
            cost[u * size + x] += same < other ? same : other;
        }
    }
    int best = far;
    for (int x = 0; x < size; x++)
        if (cost[size + x] < best) best = cost[size + x];
    free(head);
    free(next);
    free(end);
    free(turn);
    free(parent);
    free(way);
    free(order);
    free(cost);
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* from = (int*)malloc(n * sizeof(int));
    int* to = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%d\n", fewest_turns(n, k, from, to));
    free(from);
    free(to);
    return 0;
}
