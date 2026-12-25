#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int winning_cuts(int n, const int* u, const int* v) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* need = (int*)malloc((n + 1) * sizeof(int));
    int m = 0, size = 1, total = 0;
    for (int i = 0; i <= n; i++) head[i] = need[i] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[m] = v[i]; next[m] = head[u[i]]; head[u[i]] = m++;
        to[m] = u[i]; next[m] = head[v[i]]; head[v[i]] = m++;
    }
    order[0] = 1;
    for (int i = 0; i < size; i++) {
        int box = order[i];
        for (int e = head[box]; e >= 0; e = next[e])
            if (to[e] != parent[box]) {
                parent[to[e]] = box;
                order[size++] = to[e];
            }
    }
    for (int i = n - 1; i > 0; i--) value[parent[order[i]]] ^= value[order[i]] + 1;
    need[1] = 0;
    for (int i = 1; i < n; i++) {
        int box = order[i], top = parent[box];
        if (need[top] < 0) continue;
        int rest = value[top] ^ (value[box] + 1);
        if (rest == need[top]) total++;
        need[box] = (need[top] ^ rest) - 1;
    }
    free(head); free(next); free(to); free(parent); free(order); free(value); free(need);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", winning_cuts(n, u, v));
    free(u);
    free(v);
    return 0;
}
