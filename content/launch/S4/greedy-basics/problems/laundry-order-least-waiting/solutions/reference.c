#include <stdio.h>
#include <stdlib.h>

static long long *T, *W;

static int before(const void *pa, const void *pb) {
    int a = *(const int *)pa, b = *(const int *)pb;
    long long x = T[a] * W[b], y = T[b] * W[a];
    if (x != y) return x < y ? -1 : 1;
    return (a > b) - (a < b);   /* equal ratios: the smaller bag number first */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    T = malloc(sizeof(long long) * (size_t)n);
    W = malloc(sizeof(long long) * (size_t)n);
    int *order = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%lld %lld", &T[i], &W[i]);
        order[i] = i;
    }
    qsort(order, (size_t)n, sizeof(int), before);
    long long time = 0, total = 0;
    for (int k = 0; k < n; k++) {
        time += T[order[k]];
        total += W[order[k]] * time;
    }
    printf("%lld\n", total);
    char *out = malloc((size_t)n * 8 + 2);
    size_t len = 0;
    for (int k = 0; k < n; k++) {
        len += (size_t)sprintf(out + len, "%d%c", order[k] + 1, k + 1 < n ? ' ' : '\n');
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(order);
    free(T);
    free(W);
    return 0;
}
