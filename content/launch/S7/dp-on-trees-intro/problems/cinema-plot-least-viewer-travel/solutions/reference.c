#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i], length[i] for i = 2..n; viewers[i], plot[i] for i = 1..n. Returns the village. */
int cinema_spot(int n, const int* parent, const int* length, const int* viewers, const int* plot, long long* total) {
    long long* size = (long long*)malloc((n + 1) * sizeof(long long));
    long long* cost = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 1; v <= n; v++) size[v] = viewers[v];
    for (int v = n; v >= 2; v--) size[parent[v]] += size[v];
    for (int v = 2; v <= n; v++) cost[1] += size[v] * length[v];
    for (int v = 2; v <= n; v++) cost[v] = cost[parent[v]] + length[v] * (size[1] - 2 * size[v]);
    int best = 0;
    for (int v = 1; v <= n; v++)
        if (plot[v] == 1 && (best == 0 || cost[v] < cost[best])) best = v;
    *total = cost[best];
    free(size);
    free(cost);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* viewers = (int*)calloc(n + 1, sizeof(int));
    int* plot = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* length = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &viewers[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &plot[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    long long total;
    int village = cinema_spot(n, parent, length, viewers, plot, &total);
    printf("%d %lld\n", village, total);
    free(viewers);
    free(plot);
    free(parent);
    free(length);
    return 0;
}
