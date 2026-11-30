#include <stdio.h>
#include <stdlib.h>

/* long long values, 1 big buffer, 1 fwrite. */
int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long *b = malloc(sizeof(long long) * (size_t)m);
    for (int i = 0; i < n; i++) if (scanf("%lld", &a[i]) != 1) return 0;
    for (int j = 0; j < m; j++) if (scanf("%lld", &b[j]) != 1) return 0;
    char *out = malloc((size_t)n * m * 15 + 16);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            len += sprintf(out + len, j > 0 ? " %lld" : "%lld", a[i] * b[j]);
        }
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    free(b);
    return 0;
}
