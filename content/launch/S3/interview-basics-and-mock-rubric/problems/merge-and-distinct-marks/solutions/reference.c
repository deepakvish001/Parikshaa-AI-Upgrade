#include <stdio.h>
#include <stdlib.h>

/* 2 pointers, running while either list has scores left. */
int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (n + 1));
    for (int k = 0; k < n; k++)
        if (scanf("%lld", &a[k]) != 1) return 0;
    if (scanf("%d", &m) != 1) return 0;
    long long *b = malloc(sizeof(long long) * (m + 1));
    for (int k = 0; k < m; k++)
        if (scanf("%lld", &b[k]) != 1) return 0;
    long long *merged = malloc(sizeof(long long) * (n + m));
    long long *distinct = malloc(sizeof(long long) * (n + m));
    int i = 0, j = 0, t = 0, d = 0;
    while (i < n || j < m) {
        long long x;
        if (j == m || (i < n && a[i] <= b[j])) x = a[i++];
        else x = b[j++];
        merged[t++] = x;
        if (d == 0 || distinct[d - 1] != x) distinct[d++] = x;
    }
    char *buf = malloc((size_t)(t + d) * 13 + 4);
    char *p = buf;
    for (int k = 0; k < t; k++) p += sprintf(p, k ? " %lld" : "%lld", merged[k]);
    *p++ = '\n';
    for (int k = 0; k < d; k++) p += sprintf(p, k ? " %lld" : "%lld", distinct[k]);
    *p++ = '\n';
    fwrite(buf, 1, p - buf, stdout);
    return 0;
}
