#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int shortest_round(int n, int m, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* dist = (int*)malloc((n + 1) * sizeof(int));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = dist[i] = -1;
    int e = 0;
    for (int i = 0; i < m; i++) {
        to[e] = b[i];
        next[e] = head[a[i]];
        head[a[i]] = e++;
        to[e] = a[i];
        next[e] = head[b[i]];
        head[b[i]] = e++;
    }
    dist[1] = 0;
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int u = order[i];
        for (int k = head[u]; k >= 0; k = next[k]) {
            int v = to[k];
            if (dist[v] < 0) {
                dist[v] = dist[u] + 1;
                first[v] = u == 1 ? v : first[u];
                order[size++] = v;
            }
        }
    }
    int best = -1;
    for (int i = 0; i < m; i++) {
        int u = a[i], v = b[i];
        if (u != 1 && v != 1 && first[u] && first[v] && first[u] != first[v]) {
            int length = dist[u] + dist[v] + 1;
            if (best < 0 || length < best) best = length;
        }
    }
    free(head); free(next); free(to); free(dist); free(first); free(order);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", shortest_round(n, m, a, b));
    free(a); free(b);
    return 0;
}
