#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Index arithmetic instead of moving anyone: after shift moves, the line starts at index shift. */
int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char (*names)[8] = malloc(sizeof(*names) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%7s", names[i]) != 1) return 0;
    long long shift = 0;
    for (int i = 0; i < m; i++) {
        long long k;
        if (scanf("%lld", &k) != 1) return 0;
        shift = (shift + k % n) % n;
    }
    char *out = malloc((size_t)n * 8 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        const char *s = names[(shift + i) % n];
        size_t l = strlen(s);
        if (i) out[len++] = ' ';
        memcpy(out + len, s, l);
        len += l;
    }
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(names);
    free(out);
    return 0;
}
