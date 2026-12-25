#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long key(long long dx, long long dy) {
    return (dx + 4000000LL) * 10000000LL + (dy + 4000000LL);
}

static int by_value(const void* a, const void* b) {
    long long p = *(const long long*)a, q = *(const long long*)b;
    return (p > q) - (p < q);
}

/* sticker i is at (x[i], y[i]). Returns how many to add. */
int stickers_needed(int n, int cx, int cy, const int* x, const int* y) {
    long long* all = (long long*)malloc(4 * (size_t)n * sizeof(long long));
    int m = 0;
    for (int i = 0; i < n; i++) {
        long long dx = x[i] - cx, dy = y[i] - cy;
        for (int turn = 0; turn < 4; turn++) {
            long long old = dx;
            dx = -dy;
            dy = old;
            all[m++] = key(dx, dy);
        }
    }
    qsort(all, m, sizeof(long long), by_value);
    int distinct = 0;
    for (int i = 0; i < m; i++)
        if (i == 0 || all[i] != all[i - 1]) distinct++;
    free(all);
    return distinct - n;
}

int main(void) {
    int n, cx, cy;
    if (scanf("%d %d %d", &n, &cx, &cy) != 3) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &y[i]);
    printf("%d\n", stickers_needed(n, cx, cy, x, y));
    free(x);
    free(y);
    return 0;
}
