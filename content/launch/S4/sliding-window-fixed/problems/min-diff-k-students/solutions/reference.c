#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *h = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    qsort(h, (size_t)n, sizeof(int), cmp_int);
    int best = h[k - 1] - h[0];
    for (int i = 0; i + k - 1 < n; i++) {
        int diff = h[i + k - 1] - h[i];
        if (diff < best) best = diff;
    }
    printf("%d\n", best);
    free(h);
    return 0;
}
