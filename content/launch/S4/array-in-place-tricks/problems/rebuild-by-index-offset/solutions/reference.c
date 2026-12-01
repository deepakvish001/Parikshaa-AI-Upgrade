#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* a[i] holds old + new * n after pass 1, about 10^10 at most: long long */
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) a[i] += (a[a[i]] % n) * n;   /* old part stays in a[i] % n */
    for (int i = 0; i < n; i++) a[i] /= n;                   /* keep the new part */
    char *out = malloc((size_t)n * 8 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += (size_t)sprintf(out + len, i ? " %lld" : "%lld", a[i]);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
