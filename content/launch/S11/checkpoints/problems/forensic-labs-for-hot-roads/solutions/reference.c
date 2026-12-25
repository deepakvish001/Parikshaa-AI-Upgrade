#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int w, a, b;
} Road;

static int by_heat(const void* p, const void* q) {
    int x = ((const Road*)p)->w, y = ((const Road*)q)->w;
    return (x > y) - (x < y);
}

static int down(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x < y) - (x > y);
}

static int find_boss(int* boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

/* Road j joins a[j] and b[j] with heat w[j]. Writes the totals for k = 1..n. */
void lab_damage(int n, int m, const int* a, const int* b, const int* w, long long* totals) {
    Road* road = (Road*)malloc((m + 1) * sizeof(Road));
    for (int j = 0; j < m; j++) road[j] = (Road){w[j], a[j], b[j]};
    qsort(road, m, sizeof(Road), by_heat);
    int* boss = (int*)malloc(3 * (n + 1) * sizeof(int));
    int *size = boss + n + 1, *heat = boss + 2 * (n + 1);
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    long long* paths = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) {
        boss[i] = i;
        size[i] = 1;
        heat[i] = 0;
    }
    long long everything = 0;
    int count = 0;
    for (int j = 0; j < m; j++) {
        int x = find_boss(boss, road[j].a), y = find_boss(boss, road[j].b);
        if (x == y) continue;
        long long step_x = (long long)size[x] * (road[j].w - heat[x]);
        long long step_y = (long long)size[y] * (road[j].w - heat[y]);
        everything += step_x + step_y;
        long long keep = best[x] + step_x, drop = best[y] + step_y;
        if (keep < drop) {
            long long t = keep;
            keep = drop;
            drop = t;
        }
        paths[count++] = drop;
        if (size[x] < size[y]) {
            int t = x;
            x = y;
            y = t;
        }
        boss[y] = x;
        size[x] += size[y];
        heat[x] = road[j].w;
        best[x] = keep;
    }
    paths[count] = best[find_boss(boss, 1)];
    qsort(paths, n, sizeof(long long), down);
    for (int k = 0; k < n; k++) {
        everything -= paths[k];
        totals[k] = everything;
    }
    free(road);
    free(boss);
    free(best);
    free(paths);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((3 * m + 1) * sizeof(int));
    int *b = a + m, *w = a + 2 * m;
    long long* totals = (long long*)malloc(n * sizeof(long long));
    for (int j = 0; j < m; j++) scanf("%d %d %d", &a[j], &b[j], &w[j]);
    lab_damage(n, m, a, b, w, totals);
    for (int k = 0; k < n; k++) printf("%lld ", totals[k]);
    printf("\n");
    free(a);
    free(totals);
    return 0;
}
