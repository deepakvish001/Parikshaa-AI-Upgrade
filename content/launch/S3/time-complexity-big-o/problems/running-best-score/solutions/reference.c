#include <stdio.h>
#include <stdlib.h>

/* One pass: keep the best score so far, starting from the first score. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    char *buf = malloc((size_t)n * 12 + 2);
    size_t len = 0;
    int best = a[0];
    for (int i = 0; i < n; i++) {
        if (a[i] > best) best = a[i];
        if (i > 0) buf[len++] = ' ';
        len += sprintf(buf + len, "%d", best);
    }
    buf[len++] = '\n';
    fwrite(buf, 1, len, stdout);
    free(a);
    free(buf);
    return 0;
}
