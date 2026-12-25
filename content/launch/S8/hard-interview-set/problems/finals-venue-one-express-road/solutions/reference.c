#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long least_travel(int n, const int* teams, const int (*roads)[3]) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int* len = (int*)calloc(2 * n, sizeof(int));
    int edges = 0;
    for (int i = 0; i < n - 1; i++)
        for (int k = 0; k < 2; k++) {
            int a = roads[i][k], b = roads[i][1 - k];
            to[++edges] = b;
            len[edges] = roads[i][2];
            next[edges] = head[a];
            head[a] = edges;
        }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int x = order[i];
        for (int e = head[x]; e; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                up[to[e]] = len[e];
                order[size++] = to[e];
            }
    }
    long long* side = (long long*)calloc(n + 1, sizeof(long long));
    long long every = 0, total = 0, largest = 0;
    for (int i = 0; i < n; i++) {
        side[i + 1] = teams[i];
        every += teams[i];
    }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i];
        long long small = side[x] < every - side[x] ? side[x] : every - side[x];
        long long cost = up[x] * small;
        total += cost;
        if (cost > largest) largest = cost;
        side[parent[x]] += side[x];
    }
    return total - largest;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* teams = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &teams[i]);
    int (*roads)[3] = calloc(n, sizeof(*roads));
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &roads[i][0], &roads[i][1], &roads[i][2]);
    printf("%lld\n", least_travel(n, teams, (const int(*)[3])roads));
    return 0;
}
