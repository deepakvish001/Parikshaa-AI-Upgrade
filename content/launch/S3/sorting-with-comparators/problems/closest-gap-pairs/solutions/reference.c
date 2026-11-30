#include <stdio.h>
#include <stdlib.h>

/* qsort compare: small to big, written without subtraction so it cannot overflow. */
static int cmp_int(const void *pa, const void *pb) {
    int x = *(const int *)pa, y = *(const int *)pb;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    qsort(a, (size_t)n, sizeof(int), cmp_int);
    long long best = (long long)a[1] - a[0];
    int *pairs = malloc(sizeof(int) * (size_t)n);
    int count = 0;
    for (int i = 0; i + 1 < n; i++) {
        long long gap = (long long)a[i + 1] - a[i];
        if (gap < best) {
            best = gap;
            pairs[0] = i;
            count = 1;
        } else if (gap == best) {
            pairs[count++] = i;
        }
    }
    char *out = malloc((size_t)count * 25 + 32);
    size_t len = (size_t)sprintf(out, "%lld %d\n", best, count);
    for (int p = 0; p < count; p++) len += (size_t)sprintf(out + len, "%d %d\n", a[pairs[p]], a[pairs[p] + 1]);
    fwrite(out, 1, len, stdout);
    free(out);
    free(pairs);
    free(a);
    return 0;
}
