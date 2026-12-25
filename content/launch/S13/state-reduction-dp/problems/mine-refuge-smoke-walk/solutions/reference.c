#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i], crew[i], cost[i] belong to chamber i; index 0 is not used */
long long safest_plan(int n, const int* up, const int* crew, const int* cost) {
    const long long INF = 1000000000000000LL;
    long long most = 1, best = 0;
    for (int i = 1; i <= n; i++)
        if (cost[i] > most) most = cost[i];
    int far = 1;
    while ((far + 1LL) * (far + 2) * (far + 2) <= 4 * most) far++;
    int width = far + 2;
    size_t cells = (size_t)(n + 1) * width;
    long long* joined = (long long*)calloc(cells, sizeof(long long));
    long long* change = (long long*)malloc(cells * sizeof(long long));
    long long* inside = (long long*)malloc(width * sizeof(long long));
    for (size_t i = 0; i < cells; i++) change[i] = INF;
    for (int v = n; v >= 1; v--) {
        long long *sum = joined + (size_t)v * width, *add = change + (size_t)v * width;
        inside[0] = cost[v] + sum[1];
        best = inside[0];
        for (int k = 1; k <= far; k++) {
            inside[k] = (long long)crew[v] * k * k + sum[k + 1] + add[k];
            if (inside[k] < best) best = inside[k];
        }
        if (v == 1) break;
        long long *sum_up = joined + (size_t)up[v] * width, *add_up = change + (size_t)up[v] * width;
        long long later = best; /* what v pays when the refuge is one tunnel farther */
        for (int k = far + 1; k >= 1; k--) {
            long long pay = best;
            if (k <= far && (long long)crew[v] * k * k + sum[k + 1] < pay) pay = (long long)crew[v] * k * k + sum[k + 1];
            sum_up[k] += pay;
            if (inside[k - 1] - later < add_up[k]) add_up[k] = inside[k - 1] - later;
            later = pay;
        }
    }
    free(joined);
    free(change);
    free(inside);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* crew = (int*)calloc(n + 1, sizeof(int));
    int* cost = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &crew[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &cost[i]);
    printf("%lld\n", safest_plan(n, up, crew, cost));
    free(up);
    free(crew);
    free(cost);
    return 0;
}
