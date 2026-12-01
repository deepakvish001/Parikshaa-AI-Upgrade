#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long *x = malloc(sizeof(long long) * (size_t)n);
    for (int t = 0; t < n; t++) scanf("%lld", &x[t]);
    qsort(x, (size_t)n, sizeof(long long), cmp);
    int h = n / 2;
    /* i: next unpaired stall of the left half; j: the right half, in order */
    int i = 0;
    for (int j = n - h; j < n; j++) {
        if (i < h && x[j] - x[i] >= d) i++;
    }
    printf("%d\n", i);
    free(x);
    return 0;
}
