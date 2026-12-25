#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long value, many;
} Run;

static int dearer(const void* a, const void* b) {
    long long x = ((const Run*)a)->value, y = ((const Run*)b)->value;
    return (x < y) - (x > y);
}

/* Kind i has size number g[i] (from 1), value v[i] and c[i] crates. Return the largest total earning. */
long long best_load(int z, const int* sizes, int n, const int* g, const int* v, const int* c, int m, const int* vans) {
    long long* places = (long long*)calloc(z, sizeof(long long));
    for (int j = 0; j < m; j++) {
        int room = vans[j];
        for (int s = z - 1; s >= 0; s--) {
            places[s] += room / sizes[s];
            room %= sizes[s];
        }
    }
    int limit = 4 * n + 100, waiting = 0;
    Run* runs = (Run*)malloc(limit * sizeof(Run));
    Run* bundles = (Run*)malloc(2 * limit * sizeof(Run));
    int* first = (int*)calloc(z + 2, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) first[g[i]]++;
    for (int s = 1; s <= z; s++) first[s] += first[s - 1];
    for (int i = n - 1; i >= 0; i--) order[--first[g[i]]] = i;
    first[z + 1] = n;
    long long total = 0;
    for (int s = 0; s < z; s++) {
        int count_runs = waiting, from = first[s + 1], to = first[s + 2];
        if (count_runs + to - from > limit) {
            limit = 2 * (count_runs + to - from);
            runs = (Run*)realloc(runs, limit * sizeof(Run));
        }
        memcpy(runs, bundles, waiting * sizeof(Run));
        for (int i = from; i < to; i++) {
            runs[count_runs].value = v[order[i]];
            runs[count_runs++].many = c[order[i]];
        }
        qsort(runs, count_runs, sizeof(Run), dearer);
        bundles = (Run*)realloc(bundles, (2 * count_runs + 2) * sizeof(Run));
        waiting = 0;
        long long room = places[s], ratio = s + 1 < z ? sizes[s + 1] / sizes[s] : 1;
        long long filled = 0, worth = 0; /* the bundle that is not full yet */
        for (int i = 0; i < count_runs; i++) {
            long long value = runs[i].value, many = runs[i].many;
            long long taken = many < room ? many : room;
            room -= taken;
            total += taken * value;
            many -= taken;
            if (filled > 0 && many > 0) {
                long long part = many < ratio - filled ? many : ratio - filled;
                filled += part;
                worth += part * value;
                many -= part;
                if (filled == ratio) {
                    bundles[waiting].value = worth;
                    bundles[waiting++].many = 1;
                    filled = worth = 0;
                }
            }
            if (many >= ratio) {
                bundles[waiting].value = value * ratio;
                bundles[waiting++].many = many / ratio;
                many %= ratio;
            }
            if (many > 0) {
                filled = many;
                worth = many * value;
            }
        }
        if (filled > 0) {
            bundles[waiting].value = worth;
            bundles[waiting++].many = 1;
        }
    }
    free(places);
    free(runs);
    free(bundles);
    free(first);
    free(order);
    return total;
}

int main(void) {
    int z, n, m;
    if (scanf("%d %d %d", &z, &n, &m) != 3) return 0;
    int* sizes = (int*)malloc(z * sizeof(int));
    int* g = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    int* vans = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < z; i++) scanf("%d", &sizes[i]);
    for (int i = 0; i < n; i++) scanf("%d %d %d", &g[i], &v[i], &c[i]);
    for (int i = 0; i < m; i++) scanf("%d", &vans[i]);
    printf("%lld\n", best_load(z, sizes, n, g, v, c, m, vans));
    free(sizes);
    free(g);
    free(v);
    free(c);
    free(vans);
    return 0;
}
