#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_first(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* boxes holds 6 numbers per box. Return the volume inside at least k boxes. */
long long thick_volume(int n, const int* boxes, int k) {
    int xs[200], zs[200], ends[200][3], slab[200][4];
    for (int i = 0; i < n; i++) {
        const int* b = boxes + 6 * i;
        xs[2 * i] = b[0];
        xs[2 * i + 1] = b[3];
        zs[2 * i] = b[2];
        zs[2 * i + 1] = b[5];
        ends[2 * i][0] = b[1];
        ends[2 * i][1] = 1;
        ends[2 * i][2] = i;
        ends[2 * i + 1][0] = b[4];
        ends[2 * i + 1][1] = -1;
        ends[2 * i + 1][2] = i;
    }
    qsort(xs, 2 * n, sizeof(int), by_first);
    qsort(zs, 2 * n, sizeof(int), by_first);
    qsort(ends, 2 * n, sizeof(ends[0]), by_first);
    long long total = 0;
    for (int m = 0; m + 1 < 2 * n; m++) {
        if (zs[m] == zs[m + 1]) continue;
        int size = 0;
        for (int i = 0; i < 2 * n; i++) {
            const int* b = boxes + 6 * ends[i][2];
            if (b[2] <= zs[m] && zs[m + 1] <= b[5]) {
                slab[size][0] = ends[i][0];
                slab[size][1] = ends[i][1];
                slab[size][2] = b[0];
                slab[size][3] = b[3];
                size++;
            }
        }
        long long area = 0;
        for (int j = 0; j + 1 < 2 * n; j++) {
            if (xs[j] == xs[j + 1]) continue;
            int open = 0, last = 0;
            long long length = 0;
            for (int i = 0; i < size; i++) {
                if (slab[i][2] <= xs[j] && xs[j + 1] <= slab[i][3]) {
                    if (open >= k) length += slab[i][0] - last;
                    open += slab[i][1];
                    last = slab[i][0];
                }
            }
            area += length * (xs[j + 1] - xs[j]);
        }
        total += area * (zs[m + 1] - zs[m]);
    }
    return total;
}

int main(void) {
    int n, k, boxes[600];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < 6 * n; i++) scanf("%d", &boxes[i]);
    printf("%lld\n", thick_volume(n, boxes, k));
    return 0;
}
