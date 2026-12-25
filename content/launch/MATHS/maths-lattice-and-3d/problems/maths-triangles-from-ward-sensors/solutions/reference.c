#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key; long long weight; } Item;

static int by_item(const void* a, const void* b) {
    int p = ((const Item*)a)->key, q = ((const Item*)b)->key;
    return p < q ? -1 : p > q;
}

/* The sensors are at (x[i], y[i]). Return the number of triples with positive area. */
long long count_triangles(const int* x, const int* y, int n) {
    static Item all[1500], spots[1500], dirs[1500];
    for (int i = 0; i < n; i++) {
        all[i].key = (x[i] + 10000) * 20001 + (y[i] + 10000);
        all[i].weight = 1;
    }
    qsort(all, n, sizeof(Item), by_item);
    int m = 0;
    for (int i = 0; i < n; i++) {
        if (m && spots[m - 1].key == all[i].key) spots[m - 1].weight++;
        else spots[m++] = all[i];
    }
    long long bad = 0, later = n, total = n;
    for (int i = 0; i < m; i++) {
        long long w = spots[i].weight;
        later -= w;
        bad += w * (w - 1) * (w - 2) / 6 + w * (w - 1) / 2 * later;
        int k = 0;
        for (int j = i + 1; j < m; j++) {
            int dx = spots[j].key / 20001 - spots[i].key / 20001;
            int dy = spots[j].key % 20001 - spots[i].key % 20001;
            int a = dx, b = abs(dy);
            while (b) {
                int r = a % b;
                a = b;
                b = r;
            }
            dirs[k].key = dx / a * 100003 + dy / a;
            dirs[k++].weight = spots[j].weight;
        }
        qsort(dirs, k, sizeof(Item), by_item);
        long long before = 0;
        for (int t = 0; t < k; t++) {
            if (t == 0 || dirs[t].key != dirs[t - 1].key) before = 0;
            long long u = dirs[t].weight;
            bad += w * (before * u + u * (u - 1) / 2);
            before += u;
        }
    }
    return total * (total - 1) * (total - 2) / 6 - bad;
}

int main(void) {
    static int x[1500], y[1500];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%lld\n", count_triangles(x, y, n));
    return 0;
}
