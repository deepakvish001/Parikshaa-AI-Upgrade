#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root_of(int* par, int x) {
    while (par[x] != x) {
        par[x] = par[par[x]];
        x = par[x];
    }
    return x;
}

static int by_need(const void* a, const void* b) {
    return ((const int*)a)[2] - ((const int*)b)[2];
}

/* f[i] is the fuel of planet i; lanes are u, v, d; missions are s, p. Writes one number a mission into out. */
void final_fuel(int n, const int* f, int m, int (*lanes)[3], int q, int (*missions)[2], long long* out) {
    int size = n + 1, all = 2 * n + 1;
    const long long INF = 1LL << 60;
    int* par = (int*)malloc(all * sizeof(int));
    long long* total = (long long*)calloc(all, sizeof(long long));
    long long* gate = (long long*)malloc(all * sizeof(long long));
    int* jumps[16];
    long long* worst[16];
    for (int k = 0; k < 16; k++) {
        jumps[k] = (int*)malloc(all * sizeof(int));
        worst[k] = (long long*)malloc(all * sizeof(long long));
    }
    for (int i = 0; i < all; i++) {
        par[i] = jumps[0][i] = i;
        gate[i] = INF;
    }
    for (int i = 1; i <= n; i++) total[i] = f[i];
    qsort(lanes, m, sizeof(*lanes), by_need);
    for (int i = 0; i < m; i++) {
        int a = root_of(par, lanes[i][0]), b = root_of(par, lanes[i][1]);
        if (a == b) continue;
        total[size] = total[a] + total[b];
        par[a] = par[b] = jumps[0][a] = jumps[0][b] = size;
        gate[a] = gate[b] = lanes[i][2];
        size++;
    }
    for (int x = 0; x < size; x++) worst[0][x] = gate[x] < INF ? gate[x] - total[x] : INF;
    for (int k = 1; k < 16; k++)
        for (int x = 0; x < size; x++) {
            int y = jumps[k - 1][x];
            jumps[k][x] = jumps[k - 1][y];
            worst[k][x] = worst[k - 1][x] > worst[k - 1][y] ? worst[k - 1][x] : worst[k - 1][y];
        }
    for (int i = 0; i < q; i++) {
        int x = missions[i][0], p = missions[i][1];
        for (int k = 15; k >= 0; k--)
            if (worst[k][x] <= p) x = jumps[k][x];
        out[i] = p + total[x];
    }
    for (int k = 0; k < 16; k++) {
        free(jumps[k]);
        free(worst[k]);
    }
    free(par);
    free(total);
    free(gate);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* f = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &f[i]);
    int (*lanes)[3] = malloc((m + 1) * sizeof(*lanes));
    int (*missions)[2] = malloc(q * sizeof(*missions));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &lanes[i][0], &lanes[i][1], &lanes[i][2]);
    for (int i = 0; i < q; i++) scanf("%d %d", &missions[i][0], &missions[i][1]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    final_fuel(n, f, m, lanes, q, missions, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
