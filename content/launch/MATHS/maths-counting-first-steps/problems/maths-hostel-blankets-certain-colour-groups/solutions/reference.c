#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* x, const void* y) {
    return *(const int*)y - *(const int*)x;
}
/* count[i] blankets of colour i, c colours. Returns the smallest safe number of blankets, or -1. */
long long fewest_picks(const int* count, int c, int k, int m) {
    long long worst = 0;
    int* extra = (int*)calloc(c, sizeof(int));
    int ready = 0;
    for (int i = 0; i < c; i++) {
        int low = count[i] < k - 1 ? count[i] : k - 1;
        worst += low;
        extra[i] = count[i] - low;
        if (count[i] >= k) ready++;
    }
    if (ready < m) {
        free(extra);
        return -1;
    }
    qsort(extra, c, sizeof(int), larger_first);
    for (int i = 0; i < m - 1; i++) worst += extra[i];
    free(extra);
    return worst + 1;
}

int main(void) {
    int c, k, m;
    if (scanf("%d %d %d", &c, &k, &m) != 3) return 0;
    int* count = (int*)calloc(c, sizeof(int));
    for (int i = 0; i < c; i++) scanf("%d", &count[i]);
    printf("%lld\n", fewest_picks(count, c, k, m));
    free(count);
    return 0;
}
