#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int a, b, at;
} Boat;

static int by_wave_down(const void* x, const void* y) {
    return ((const Boat*)y)->a - ((const Boat*)x)->a;
}

static int by_wind(const void* x, const void* y) {
    return ((const Boat*)x)->b - ((const Boat*)y)->b;
}

static int kth(const int* tree, int n, int top, int k) {
    int pos = 0;
    for (int step = top; step; step /= 2)
        if (pos + step <= n && tree[pos + step] < k) {
            pos += step;
            k -= tree[pos];
        }
    return pos;
}

int most_hacks(long long h, long long budget, int n, const int* wave, const int* wind) {
    Boat* boats = (Boat*)malloc(n * sizeof(Boat));
    Boat* order = (Boat*)malloc(n * sizeof(Boat));
    int* rank = (int*)malloc(n * sizeof(int));
    int* tree = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) boats[i] = (Boat){wave[i], wind[i], 0};
    qsort(boats, n, sizeof(Boat), by_wave_down);
    for (int i = 0; i < n; i++) order[i] = (Boat){boats[i].a, boats[i].b, i};
    qsort(order, n, sizeof(Boat), by_wind);
    for (int i = 0; i < n; i++) rank[order[i].at] = i + 1;
    int top = 1;
    while (top * 2 <= n) top *= 2;
    int lo = 0, hi = budget / h < n ? (int)(budget / h) : n;
    while (lo < hi) {
        int want = (lo + hi + 1) / 2;
        memset(tree, 0, (n + 1) * sizeof(int));
        long long best = 1000000000000000000LL;
        for (int size = 0; size < n; size++) {
            int need = want - (n - size);
            long long y = need > 0 ? order[kth(tree, n, top, need)].b + 1LL : 0;
            if (boats[size].a + 1LL + y < best) best = boats[size].a + 1LL + y;
            for (int i = rank[size]; i <= n; i += i & -i) tree[i]++;
        }
        long long only_wind = order[kth(tree, n, top, want)].b + 1LL;
        if (only_wind < best) best = only_wind;
        if (best + h * want <= budget) lo = want;
        else hi = want - 1;
    }
    free(boats);
    free(order);
    free(rank);
    free(tree);
    return lo;
}

int main(void) {
    int n;
    long long h, budget;
    if (scanf("%d %lld %lld", &n, &h, &budget) != 3) return 0;
    int* wave = (int*)malloc(n * sizeof(int));
    int* wind = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &wave[i], &wind[i]);
    printf("%d\n", most_hacks(h, budget, n, wave, wind));
    return 0;
}
