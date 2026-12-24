#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_repairs(int n, const int* u_of, const int* v_of, const int* s_of) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int* cost = (int*)calloc(2 * n, sizeof(int));
    int used = 1;
    for (int i = 0; i < n - 1; i++) {
        to[used] = v_of[i]; cost[used] = s_of[i]; link[used] = head[u_of[i]]; head[u_of[i]] = used++;
        to[used] = u_of[i]; cost[used] = s_of[i]; link[used] = head[v_of[i]]; head[v_of[i]] = used++;
    }
    int* order = (int*)calloc(n, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < n; i++) {
        int u = order[i];
        for (int e = head[u]; e; e = link[e])
            if (to[e] != parent[u]) {
                parent[to[e]] = u;
                order[size++] = to[e];
            }
    }
    long long* spare = (long long*)calloc(n + 1, sizeof(long long));
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        int u = order[i];
        long long gain = 0;
        for (int e = head[u]; e; e = link[e]) {
            int v = to[e];
            if (v != parent[u]) {
                spare[u] += best[v];
                long long extra = spare[v] + cost[e] - best[v];
                if (extra > gain) gain = extra;
            }
        }
        best[u] = spare[u] + gain;
    }
    return best[1];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int u[40000], v[40000], s[40000];
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &s[i]);
    printf("%lld\n", best_repairs(n, u, v, s));
    return 0;
}
