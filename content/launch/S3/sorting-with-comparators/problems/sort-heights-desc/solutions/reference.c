#include <stdio.h>
#include <stdlib.h>

/* qsort wants a negative number when x must come first. (x < y) - (x > y) never subtracts the values. */
static int desc(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x < y) - (x > y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *h = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &h[i]) != 1) return 0;
    qsort(h, n, sizeof(int), desc);
    char *out = malloc((size_t)n * 13 + 8);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += sprintf(out + len, i ? " %d" : "%d", h[i]);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(h);
    free(out);
    return 0;
}
