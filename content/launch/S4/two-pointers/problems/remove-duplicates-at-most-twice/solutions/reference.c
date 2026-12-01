#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *c = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    /* w = how many entries are kept so far; the kept entries are c[0..w-1] */
    int w = 0;
    for (int i = 0; i < n; i++) {
        if (w < 2 || c[i] != c[w - 2]) {
            c[w] = c[i];
            w++;
        }
    }
    char *out = malloc((size_t)w * 21 + 32);
    size_t len = (size_t)sprintf(out, "%d\n", w);
    for (int i = 0; i < w; i++) len += (size_t)sprintf(out + len, i ? " %lld" : "%lld", c[i]);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(c);
    return 0;
}
