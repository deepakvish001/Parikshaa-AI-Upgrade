#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long larger(long long a, long long b) { return a > b ? a : b; }

/* w[1..n]; ropeway i joins u[i] and v[i]. Returns the earning and writes the number of stalls. */
long long best_stalls(int n, const int* w, const int* u, const int* v, long long* stalls) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to[++edges] = v[i];
        next[edges] = head[u[i]];
        head[u[i]] = edges;
        to[++edges] = u[i];
        next[edges] = head[v[i]];
        head[v[i]] = edges;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    for (int at = 0, size = 1; at < size; at++) {
        int x = order[at];
        for (int e = head[x]; e != 0; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                order[size++] = to[e];
            }
    }
    const long long big = 100000;
    long long* none = (long long*)calloc(n + 1, sizeof(long long));
    long long* alone = (long long*)calloc(n + 1, sizeof(long long));
    long long* gain = (long long*)calloc(n + 1, sizeof(long long));
    for (int x = 1; x <= n; x++) {
        alone[x] = w[x] * big - 1;
        gain[x] = -1000000000000000000LL;
    }
    for (int at = n - 1; at >= 1; at--) {
        int c = order[at], p = parent[c];
        long long paired = alone[c] + gain[c];
        none[p] += larger(none[c], larger(alone[c], paired));
        gain[p] = larger(gain[p], alone[c] - none[c]);
        alone[p] += none[c];
    }
    long long best = larger(none[1], larger(alone[1], alone[1] + gain[1]));
    long long money = (best + big - 1) / big;
    *stalls = money * big - best;
    return money;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = (int*)calloc(n + 1, sizeof(int));
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    long long stalls;
    long long money = best_stalls(n, w, u, v, &stalls);
    printf("%lld %lld\n", money, stalls);
    return 0;
}
