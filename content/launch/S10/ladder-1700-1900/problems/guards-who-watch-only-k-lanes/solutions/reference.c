#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x > y ? -1 : x < y;
}

/* parent[i - 2] is the parent of junction i */
long long min_guard_cost(int n, int K, const int* cost, const int* parent) {
    long long* base = (long long*)calloc(n + 1, sizeof(long long));
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    long long* savings = (long long*)malloc(n * sizeof(long long));
    /* the savings of the children of v go into savings[start[v] ..] */
    for (int i = 2; i <= n; i++) start[parent[i - 2] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    long long answer = 0;
    for (int v = n; v >= 1; v--) {
        long long* s = savings + start[v];
        qsort(s, used[v], sizeof(long long), larger_first);
        long long with_guard = base[v] + cost[v - 1], held = with_guard, open = with_guard;
        for (int k = 0; k < used[v] && k < K; k++) {
            open -= s[k];
            if (k + 1 < K) held -= s[k];
        }
        long long best = base[v] < open ? base[v] : open;
        if (v == 1) {
            answer = best;
            break;
        }
        int p = parent[v - 2];
        base[p] += held;
        if (held > best) savings[start[p] + used[p]++] = held - best;
    }
    free(base);
    free(start);
    free(used);
    free(savings);
    return answer;
}

int main(void) {
    int n, K;
    if (scanf("%d %d", &n, &K) != 2) return 0;
    int* cost = (int*)malloc(n * sizeof(int));
    int* parent = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cost[i]);
    for (int i = 0; i + 1 < n; i++) scanf("%d", &parent[i]);
    printf("%lld\n", min_guard_cost(n, K, cost, parent));
    free(cost);
    free(parent);
    return 0;
}
