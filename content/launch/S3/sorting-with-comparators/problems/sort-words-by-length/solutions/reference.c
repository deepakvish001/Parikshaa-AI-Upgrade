#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Length first, then strcmp for equal lengths. */
static int cmp(const void *p, const void *q) {
    const char *x = *(const char *const *)p, *y = *(const char *const *)q;
    size_t a = strlen(x), b = strlen(y);
    if (a != b) return a < b ? -1 : 1;
    return strcmp(x, y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *buf = malloc((size_t)n * 16);
    char **w = malloc(sizeof(char *) * n);
    for (int i = 0; i < n; i++) {
        w[i] = buf + (size_t)i * 16;
        if (scanf("%15s", w[i]) != 1) return 0;
    }
    qsort(w, n, sizeof(char *), cmp);
    char *out = malloc((size_t)n * 16 + 8);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        if (i) out[len++] = ' ';
        size_t l = strlen(w[i]);
        memcpy(out + len, w[i], l);
        len += l;
    }
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(buf);
    free(w);
    free(out);
    return 0;
}
