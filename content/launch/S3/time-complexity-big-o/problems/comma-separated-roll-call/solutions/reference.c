#include <stdio.h>
#include <stdlib.h>

/* Write every number into one buffer and print it with a single fwrite.
   Each number has at most 6 digits, plus 2 characters of separator. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *buf = malloc((size_t)n * 8 + 16);
    size_t len = 0;
    for (int i = 1; i <= n; i++) {
        if (i > 1) {
            buf[len++] = ',';
            buf[len++] = ' ';
        }
        len += sprintf(buf + len, "%d", i);
    }
    buf[len++] = '\n';
    fwrite(buf, 1, len, stdout);
    free(buf);
    return 0;
}
