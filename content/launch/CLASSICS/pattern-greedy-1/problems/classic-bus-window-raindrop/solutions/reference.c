#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_weight(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* m is the weight of the drop, drops holds the n other weights. Returns 1 or 0. */
int can_swallow_all(int m, int n, int* drops) {
    qsort(drops, n, sizeof(int), by_weight);
    long long weight = m;
    for (int i = 0; i < n; i++) {
        if (drops[i] > weight) return 0;
        weight += drops[i];
    }
    return 1;
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* drops = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &drops[i]);
    puts(can_swallow_all(m, n, drops) ? "YES" : "NO");
    free(drops);
    return 0;
}
