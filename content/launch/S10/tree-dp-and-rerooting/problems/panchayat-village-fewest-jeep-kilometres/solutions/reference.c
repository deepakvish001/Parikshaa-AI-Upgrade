#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* people[1..n]; road i joins u[i] and v[i], len[i] km. Returns the village and writes the cost. */
int meeting_village(int n, int k, const int* people, const int* u, const int* v, const int* len, long long* least) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int* w = (int*)calloc(2 * n, sizeof(int));
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to[++edges] = v[i];
        w[edges] = len[i];
        next[edges] = head[u[i]];
        head[u[i]] = edges;
        to[++edges] = u[i];
        w[edges] = len[i];
        next[edges] = head[v[i]];
        head[v[i]] = edges;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    for (int at = 0, size = 1; at < size; at++) {
        int x = order[at];
        for (int e = head[x]; e != 0; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                up[to[e]] = w[e];
                order[size++] = to[e];
            }
    }
    long long* below = (long long*)calloc(n + 1, sizeof(long long));
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) below[i] = people[i];
    for (int at = n - 1; at >= 1; at--) {
        int x = order[at];
        below[parent[x]] += below[x];
        cost[1] += up[x] * ((below[x] + k - 1) / k);
    }
    long long total = below[1];
    int best = 1;
    for (int at = 1; at < n; at++) {
        int x = order[at];
        cost[x] = cost[parent[x]] + up[x] * ((total - below[x] + k - 1) / k - (below[x] + k - 1) / k);
        if (cost[x] < cost[best] || (cost[x] == cost[best] && x < best)) best = x;
    }
    *least = cost[best];
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* people = (int*)calloc(n + 1, sizeof(int));
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* len = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &people[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &len[i]);
    long long least;
    int village = meeting_village(n, k, people, u, v, len, &least);
    printf("%d %lld\n", village, least);
    return 0;
}
