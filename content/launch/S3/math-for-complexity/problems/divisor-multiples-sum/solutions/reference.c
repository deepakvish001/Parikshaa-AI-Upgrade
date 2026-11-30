#include <stdio.h>
#include <stdlib.h>

/* House i sends a[i] to every multiple of i: about n ln n steps in all. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)(n + 1));
    int *b = calloc((size_t)(n + 1), sizeof(int));
    for (int i = 1; i <= n; i++)
        if (scanf("%d", &a[i]) != 1) a[i] = 0;
    for (int i = 1; i <= n; i++)
        for (int j = i; j <= n; j += i) b[j] += a[i];
    char *out = malloc((size_t)n * 12 + 2);
    size_t len = 0;
    for (int j = 1; j <= n; j++) len += (size_t)sprintf(out + len, j > 1 ? " %d" : "%d", b[j]);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(a);
    free(b);
    free(out);
    return 0;
}
