#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* canal i goes from u[i] to v[i], leaky if w[i] is 1. Return the routes modulo 1000000007. */
int count_routes(int n, int m, const int* u, const int* v, const int* w) {
    const int mod = 1000000007;
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int* clean = (int*)calloc(n + 1, sizeof(int));
    int* leaky = (int*)calloc(n + 1, sizeof(int));
    int len = 0;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int g = 1; g <= n; g++)
        if (waiting[g] == 0) order[len++] = g;
    clean[1] = 1;
    for (int i = 0; i < len; i++) {
        int g = order[i];
        for (int e = head[g]; e; e = link[e]) {
            int to = v[e - 1];
            if (w[e - 1]) {
                leaky[to] = (leaky[to] + clean[g]) % mod;
            } else {
                clean[to] = (clean[to] + clean[g]) % mod;
                leaky[to] = (leaky[to] + leaky[g]) % mod;
            }
            if (--waiting[to] == 0) order[len++] = to;
        }
    }
    int result = (clean[n] + leaky[n]) % mod;
    free(head); free(link); free(waiting); free(order); free(clean); free(leaky);
    return result;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%d\n", count_routes(n, m, u, v, w));
    return 0;
}
