#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Arrays are indexed 1..n; par and road are used from 2. Write the ratio to p_out / q_out. */
void best_cooperative(int n, int fee, const int* crates, const int* staff, const int* par, const int* road,
                      long long* p_out, long long* q_out) {
    long long p = 0, q = 1;
    long long* value = malloc((n + 1) * sizeof(long long));
    long long* got = malloc((n + 1) * sizeof(long long));
    long long* cost = malloc((n + 1) * sizeof(long long));
    while (1) {
        for (int i = 1; i <= n; i++) {
            value[i] = q * crates[i] - p * staff[i];
            got[i] = crates[i];
            cost[i] = staff[i];
        }
        long long best = 0;
        int at = 0;
        for (int v = n; v >= 1; v--) {
            if (at == 0 || value[v] > best) {
                best = value[v];
                at = v;
            }
            if (v > 1) {
                long long gain = value[v] - p * road[v];
                if (gain > 0) {
                    int u = par[v];
                    value[u] += gain;
                    got[u] += got[v];
                    cost[u] += cost[v] + road[v];
                }
            }
        }
        if (best - p * fee <= 0) break;
        long long a = got[at], b = cost[at] + fee;
        long long x = a, y = b;
        while (y) {
            long long r = x % y;
            x = y;
            y = r;
        }
        p = a / x;
        q = b / x;
    }
    *p_out = p;
    *q_out = q;
    free(value); free(got); free(cost);
}

int main(void) {
    int n, fee;
    if (scanf("%d %d", &n, &fee) != 2) return 0;
    int* crates = calloc(n + 1, sizeof(int));
    int* staff = calloc(n + 1, sizeof(int));
    int* par = calloc(n + 1, sizeof(int));
    int* road = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &crates[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &staff[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &par[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &road[i]);
    long long p, q;
    best_cooperative(n, fee, crates, staff, par, road, &p, &q);
    printf("%lld %lld\n", p, q);
    free(crates); free(staff); free(par); free(road);
    return 0;
}
