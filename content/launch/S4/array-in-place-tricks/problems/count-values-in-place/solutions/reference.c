#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* a[i] = the ward of trip i + 1; a cell can grow to about 10^10: long long */
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) a[(a[i] - 1) % n] += n;   /* ward v lives in cell v - 1 */
    char *out = malloc((size_t)n * 8 + 2);
    size_t len = 0;
    for (int v = 0; v < n; v++) len += (size_t)sprintf(out + len, v ? " %lld" : "%lld", (a[v] - 1) / n);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
