#include <stdio.h>
#include <stdlib.h>

/* The same idea as remove_if: a write index w moves kept numbers forward, in order. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n);
    int w = 0;
    for (int i = 0; i < n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        if (x >= 0) a[w++] = x;
    }
    char *out = malloc((size_t)n * 9 + 32);
    size_t len = 0;
    if (w == 0) len += sprintf(out, "NONE");
    for (int i = 0; i < w; i++) len += sprintf(out + len, i ? " %d" : "%d", a[i]);
    len += sprintf(out + len, "\n%d\n", n - w);
    fwrite(out, 1, len, stdout);
    free(a);
    free(out);
    return 0;
}
