#include <stdio.h>
#include <string.h>

static char a[20000][104], b[20000][104];

static void read_line(char *dst) {
    if (!fgets(dst, 104, stdin)) dst[0] = '\0';
    dst[strcspn(dst, "\r\n")] = '\0';
}

int main(void) {
    int n, m;
    char rest[16];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    fgets(rest, sizeof rest, stdin); /* eat the end of the first line */
    for (int k = 0; k < n; k++) read_line(a[k]);
    for (int k = 0; k < m; k++) read_line(b[k]);
    /* Two indices, one per log. Always write the earlier line; on equal times the first log goes first. */
    int i = 0, j = 0;
    while (i < n && j < m) {
        if (strncmp(a[i], b[j], 5) <= 0) puts(a[i++]);
        else puts(b[j++]);
    }
    while (i < n) puts(a[i++]);
    while (j < m) puts(b[j++]);
    return 0;
}
