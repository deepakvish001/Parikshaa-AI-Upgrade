#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP 100001
static int mu[TOP], len[TOP], dv[TOP][64], start[TOP + 1], fillpos[TOP + 1];
long long count_teams(int n, const int* codes, const int* us, const int* vs) {
    const long long MOD = 1000000007;
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    int* a = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int e = 0;
    for (int i = 0; i < n - 1; i++) {
        to[e] = vs[i];
        nxt[e] = head[us[i]];
        head[us[i]] = e++;
        to[e] = us[i];
        nxt[e] = head[vs[i]];
        head[vs[i]] = e++;
    }
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < n; i++) {
        int u = order[i];
        for (int k = head[u]; k >= 0; k = nxt[k])
            if (to[k] != parent[u]) {
                parent[to[k]] = u;
                order[size++] = to[k];
            }
    }
    for (int i = 1; i <= n; i++) a[i] = codes[i - 1];
    mu[1] = 1;
    for (int d = 1; d < TOP; d++) {
        for (int x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
        if (mu[d])
            for (int x = d; x < TOP; x += d) dv[x][len[x]++] = d;
    }
    for (int u = 1; u <= n; u++)
        for (int k = 0; k < len[a[u]]; k++) start[dv[a[u]][k] + 1]++;
    for (int d = 1; d <= TOP; d++) start[d] += start[d - 1];
    memcpy(fillpos, start, sizeof(start));
    int* stations = (int*)malloc((start[TOP] + 1) * sizeof(int));
    for (int i = 0; i < n; i++) {
        int u = order[i];
        for (int k = 0; k < len[a[u]]; k++) stations[fillpos[dv[a[u]][k]]++] = u;
    }
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    long long total = 0;
    for (int d = 1; d < TOP; d++) {
        for (int i = start[d]; i < start[d + 1]; i++) ways[stations[i]] = 1;
        long long found = 0;
        for (int i = start[d + 1] - 1; i >= start[d]; i--) {
            int u = stations[i], p = parent[u];
            found = (found + ways[u]) % MOD;
            if (p && a[p] % d == 0) ways[p] = ways[p] * (ways[u] + 1) % MOD;
        }
        total = (total + mu[d] * found + MOD) % MOD;
    }
    free(head);
    free(nxt);
    free(to);
    free(parent);
    free(order);
    free(a);
    free(stations);
    free(ways);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* codes = (int*)malloc(n * sizeof(int));
    int* us = (int*)malloc(n * sizeof(int));
    int* vs = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &codes[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &us[i], &vs[i]);
    printf("%lld\n", count_teams(n, codes, us, vs));
    free(codes);
    free(us);
    free(vs);
    return 0;
}
