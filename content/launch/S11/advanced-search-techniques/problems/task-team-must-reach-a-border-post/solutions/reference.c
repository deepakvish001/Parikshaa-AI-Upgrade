#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* par[i] is the boss of post i (posts from 1). Writes the fraction into p_out and q_out. */
void best_team(int n, const int* par, const int* a, const int* b, long long* p_out, long long* q_out) {
    const long long none = 4000000000000000000LL;
    long long p = 0, q = 1;
    long long* t = (long long*)malloc(6 * (size_t)n * sizeof(long long));
    long long *sum = t, *cases = t + n, *people = t + 2 * n, *cost = t + 3 * n, *costA = t + 4 * n, *costB = t + 5 * n;
    while (1) {
        for (int i = 0; i < n; i++) {
            sum[i] = a[i] * q - b[i] * p;
            cases[i] = a[i];
            people[i] = b[i];
            cost[i] = none;
        }
        long long h = 0, ha = 0, hb = 1;
        for (int v = n - 1; v >= 0; v--) {
            int leaf = cost[v] == none;
            h = leaf ? sum[v] : sum[v] - cost[v];
            ha = leaf ? cases[v] : cases[v] - costA[v];
            hb = leaf ? people[v] : people[v] - costB[v];
            if (v == 0) break;
            int u = par[v + 1] - 1;
            long long gain = 0, ga = 0, gb = 0;
            if (sum[v] > 0) {
                gain = sum[v];
                ga = cases[v];
                gb = people[v];
                sum[u] += gain;
                cases[u] += ga;
                people[u] += gb;
            }
            if (gain - h < cost[u]) {
                cost[u] = gain - h;
                costA[u] = ga - ha;
                costB[u] = gb - hb;
            }
        }
        if (h <= 0) break;
        long long x = ha, y = hb;
        while (y != 0) {
            long long r = x % y;
            x = y;
            y = r;
        }
        p = ha / x;
        q = hb / x;
    }
    *p_out = p;
    *q_out = q;
    free(t);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &par[i]);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    long long p, q;
    best_team(n, par, a, b, &p, &q);
    printf("%lld %lld\n", p, q);
    return 0;
}
