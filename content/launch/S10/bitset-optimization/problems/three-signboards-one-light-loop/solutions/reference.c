#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

static uint64_t near_[3000][47];
static const long long* rupees;

static int by_cost(const void* p, const void* q) {
    long long a = rupees[*(const int*)p], b = rupees[*(const int*)q];
    return a < b ? -1 : a > b;
}

long long cheapest_loop(int n, const long long* cost, int m, const int* u, const int* v) {
    static int order[3000], place[3000];
    rupees = cost;
    for (int i = 0; i < n; i++) order[i] = i;
    qsort(order, n, sizeof(int), by_cost);
    for (int p = 0; p < n; p++) place[order[p]] = p;
    for (int i = 0; i < m; i++) {
        int x = place[u[i] - 1], y = place[v[i] - 1];
        near_[x][y / 64] |= (uint64_t)1 << (y % 64);
        near_[y][x / 64] |= (uint64_t)1 << (x % 64);
    }
    long long best = -1;
    for (int i = 0; i < m; i++) {
        int x = place[u[i] - 1], y = place[v[i] - 1];
        for (int w = 0; w < 47; w++) {
            uint64_t both = near_[x][w] & near_[y][w];
            if (both) {
                int z = w * 64 + __builtin_ctzll(both);
                long long total = cost[order[x]] + cost[order[y]] + cost[order[z]];
                if (best < 0 || total < best) best = total;
                break;
            }
        }
    }
    return best;
}

int main(void) {
    static long long cost[3000];
    static int u[60000], v[60000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &cost[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", cheapest_loop(n, cost, m, u, v));
    return 0;
}
