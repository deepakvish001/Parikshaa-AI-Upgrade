#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void exchange_costs(int n, int k, int (*roads)[3], long long* answer) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc(2 * n * sizeof(int));
    int* to = malloc(2 * n * sizeof(int));
    int* cost = malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int links = 0;
    for (int i = 0; i + 1 < n; i++) {
        for (int side = 0; side < 2; side++) {
            int u = roads[i][side];
            to[links] = roads[i][1 - side];
            cost[links] = roads[i][2];
            next[links] = head[u];
            head[u] = links++;
        }
    }
    int* parent = calloc(n + 1, sizeof(int));
    int* length = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* size = malloc((n + 1) * sizeof(int));
    order[0] = 1;
    int seen = 1;
    for (int i = 0; i < seen; i++) {
        int v = order[i];
        for (int h = head[v]; h >= 0; h = next[h]) {
            int u = to[h];
            if (u != parent[v]) {
                parent[u] = v;
                length[u] = cost[h];
                order[seen++] = u;
            }
        }
    }
    for (int i = 0; i <= n; i++) size[i] = 1;
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];

    long long* down_price = calloc(n + 1, sizeof(long long));
    long long* up_price = calloc(n + 1, sizeof(long long));
    long long* total = calloc(n + 1, sizeof(long long));
    long long* first = calloc(n + 1, sizeof(long long));
    long long* second = calloc(n + 1, sizeof(long long));
    long long* above = calloc(n + 1, sizeof(long long));
    for (int i = 1; i < n; i++) {
        int v = order[i];
        down_price[v] = (long long)length[v] * ((size[v] + k - 1) / k);
        up_price[v] = (long long)length[v] * ((n - size[v] + k - 1) / k);
        total[1] += down_price[v];
    }
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], p = parent[v];
        long long value = down_price[v] + first[v];
        if (value > first[p]) {
            second[p] = first[p];
            first[p] = value;
        } else if (value > second[p]) {
            second[p] = value;
        }
    }
    for (int i = 1; i < n; i++) {
        int v = order[i], p = parent[v];
        long long other = down_price[v] + first[v] == first[p] ? second[p] : first[p];
        above[v] = up_price[v] + (above[p] > other ? above[p] : other);
        total[v] = total[p] - down_price[v] + up_price[v];
    }
    for (int v = 1; v <= n; v++) answer[v - 1] = total[v] - (first[v] > above[v] ? first[v] : above[v]);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int(*roads)[3] = malloc(n * sizeof(roads[0]));
    for (int i = 0; i + 1 < n; i++) scanf("%d %d %d", &roads[i][0], &roads[i][1], &roads[i][2]);
    long long* answer = malloc(n * sizeof(long long));
    exchange_costs(n, k, roads, answer);
    for (int i = 0; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
