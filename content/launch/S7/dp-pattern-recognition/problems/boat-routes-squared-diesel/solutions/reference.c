#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long diesel_sum(int n, int m, int (*channels)[3]) {
    const long long mod = 1000000007;
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[channels[i][0]];
        head[channels[i][0]] = i + 1;
    }
    long long* routes = (long long*)calloc(n + 1, sizeof(long long));
    long long* lengths = (long long*)calloc(n + 1, sizeof(long long));
    long long* squares = (long long*)calloc(n + 1, sizeof(long long));
    routes[1] = 1;
    for (int u = 1; u < n; u++) {
        long long c = routes[u], s = lengths[u], q = squares[u];
        for (int e = head[u]; e; e = link[e]) {
            int v = channels[e - 1][1];
            long long w = channels[e - 1][2];
            routes[v] = (routes[v] + c) % mod;
            lengths[v] = (lengths[v] + s + w * c) % mod;
            squares[v] = (squares[v] + q + 2 * w * s + (w * w % mod) * c) % mod;
        }
    }
    return squares[n];
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int channels[40000][3];
    for (int i = 0; i < m; i++) scanf("%d %d %d", &channels[i][0], &channels[i][1], &channels[i][2]);
    printf("%lld\n", diesel_sum(n, m, channels));
    return 0;
}
