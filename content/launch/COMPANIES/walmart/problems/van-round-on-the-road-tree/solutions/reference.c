#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[40005], head[40005], place[40005], sz[40005], heavy[40005], free_at[40005];
static long long depth[40005];

static long long apart(int a, int b) {
    long long total = depth[a] + depth[b];
    while (head[a] != head[b]) {
        if (place[head[a]] > place[head[b]]) a = up[head[a]];
        else b = up[head[b]];
    }
    return total - 2 * (depth[a] < depth[b] ? depth[a] : depth[b]);
}

static int by_place(const void* a, const void* b) {
    return place[*(const int*)a] - place[*(const int*)b];
}
/* Day j starts at start[j] and visits stops[first[j]] .. stops[first[j + 1] - 1]. Write its answer to out[j]. */
void delivery_routes(int n, const int* parent, const int* length, int q, const int* start, const int* first,
                     const int* stops, long long* out) {
    for (int v = 1; v <= n; v++) {
        sz[v] = 1;
        free_at[v] = 1;
        heavy[v] = 0;
    }
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        sz[p] += sz[v];
        if (heavy[p] == 0 || sz[v] > sz[heavy[p]]) heavy[p] = v;
    }
    head[1] = 1;
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        up[v] = p;
        depth[v] = depth[p] + length[v];
        head[v] = heavy[p] == v ? head[p] : v;
        place[v] = free_at[p];
        free_at[p] += sz[v];
        free_at[v] = place[v] + 1;
    }
    int* points = (int*)malloc((first[q] + 1) * sizeof(int));
    for (int j = 0; j < q; j++) {
        int k = first[j + 1] - first[j], s = start[j];
        for (int i = 0; i < k; i++) points[i] = stops[first[j] + i];
        points[k] = s;
        qsort(points, k + 1, sizeof(int), by_place);
        long long round_trip = 0;
        for (int i = 0; i <= k; i++) round_trip += apart(points[i ? i - 1 : k], points[i]);
        long long farthest = 0;
        for (int i = 0; i < k; i++) {
            long long far = apart(s, stops[first[j] + i]);
            if (far > farthest) farthest = far;
        }
        out[j] = round_trip - farthest;
    }
    free(points);
}
int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int parent[40005], length[40005], start[40005], first[40005], stops[40005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    for (int j = 0; j < q; j++) {
        int k;
        scanf("%d %d", &start[j], &k);
        first[j + 1] = first[j] + k;
        for (int i = first[j]; i < first[j + 1]; i++) scanf("%d", &stops[i]);
    }
    static long long out[40005];
    delivery_routes(n, parent, length, q, start, first, stops, out);
    for (int j = 0; j < q; j++) printf("%lld\n", out[j]);
    return 0;
}
