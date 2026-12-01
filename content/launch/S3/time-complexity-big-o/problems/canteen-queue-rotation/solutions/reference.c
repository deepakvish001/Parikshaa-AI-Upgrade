#include <stdio.h>
#include <stdlib.h>

/* k can be 10^18: read it as long long. Only r = k mod n moves matter. */
int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long r = k % n;
    char *buf = malloc((size_t)n * 12 + 2);
    size_t len = 0;
    for (int j = 0; j < n; j++) {
        if (j > 0) buf[len++] = ' ';
        len += sprintf(buf + len, "%lld", a[(r + j) % n]);
    }
    buf[len++] = '\n';
    fwrite(buf, 1, len, stdout);
    free(a);
    free(buf);
    return 0;
}
