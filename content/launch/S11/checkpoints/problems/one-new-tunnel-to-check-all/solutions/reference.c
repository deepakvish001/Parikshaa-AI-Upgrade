#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* p, int x) {
    while (p[x] != x) x = p[x] = p[p[x]];
    return x;
}

long long count_new_tunnels(int n, int m, const int* a, const int* b) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    long long (*count)[2] = calloc(n + 1, sizeof(*count));
    for (int v = 0; v <= n; v++) parent[v] = v;
    for (int i = 0; i < m; i++) {
        degree[a[i]]++;
        degree[b[i]]++;
        int x = root(parent, a[i]), y = root(parent, b[i]);
        if (x != y) parent[x] = y;
    }
    int pieces = 0, first = 0, second = 0;
    long long odd = 0, busy = 0;
    for (int v = 1; v <= n; v++) {
        if (degree[v] == 0) continue;
        int r = root(parent, v);
        if (count[r][0] + count[r][1] == 0) {
            pieces++;
            if (pieces == 1) first = r;
            else if (pieces == 2) second = r;
        }
        count[r][degree[v] % 2]++;
        odd += degree[v] % 2;
        busy++;
    }
    long long N = n, every = N * (N - 1) / 2, idle = N - busy, result = 0;
    if (pieces == 0) result = every;
    else if (pieces > 2 || odd > 4) result = 0;
    else if (pieces == 1) {
        long long idle_pairs = idle * (idle - 1) / 2;
        long long touching = every - idle_pairs;
        long long even = N - odd;
        if (odd == 0) result = touching;
        else if (odd == 2) result = touching - (even * (even - 1) / 2 - idle_pairs);
        else result = odd * (odd - 1) / 2;
    } else {
        long long all = (count[first][0] + count[first][1]) * (count[second][0] + count[second][1]);
        if (odd == 0) result = all;
        else if (odd == 2) result = all - count[first][0] * count[second][0];
        else result = count[first][1] * count[second][1];
    }
    free(parent);
    free(degree);
    free(count);
    return result;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", count_new_tunnels(n, m, a, b));
    free(a);
    free(b);
    return 0;
}
