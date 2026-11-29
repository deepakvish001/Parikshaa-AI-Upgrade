#include <stdio.h>
#include <stdlib.h>

/* The size is taken as a long long, because the size of -2147483648 does not fit in an int.
   Equal sizes: the smaller value, which is the negative one, goes first. */
static int cmp_abs(const void *pa, const void *pb) {
    long long a = *(const long long *)pa, b = *(const long long *)pb;
    long long sa = a < 0 ? -a : a, sb = b < 0 ? -b : b;
    if (sa != sb) return sa < sb ? -1 : 1;
    if (a != b) return a < b ? -1 : 1;
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *v = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &v[i]) != 1) return 0;
    qsort(v, (size_t)n, sizeof(long long), cmp_abs);
    char *out = malloc((size_t)n * 13 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += (size_t)sprintf(out + len, "%lld ", v[i]);
    out[len - 1] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(v);
    return 0;
}
