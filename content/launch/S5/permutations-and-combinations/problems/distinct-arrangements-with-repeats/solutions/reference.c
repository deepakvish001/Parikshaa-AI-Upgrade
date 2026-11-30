#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int found = 0;

static int cmp_char(const void *x, const void *y) {
    return *(const char *)x - *(const char *)y;
}

/* a is the sorted array of n tiles. Prints every distinct way to finish cur[0..len-1]
   with the unused tiles, one per line, in dictionary order. */
void build_arrangements(const char *a, int n, int *used, char *cur, int len) {
    if (len == n) {
        cur[n] = '\0';
        puts(cur);
        found++;
        return;
    }
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue; /* same letter, earlier copy free */
        used[i] = 1;
        cur[len] = a[i];
        build_arrangements(a, n, used, cur, len + 1);
        used[i] = 0;
    }
}

int main(void) {
    static char out_buf[1 << 20];
    char a[16], cur[16];
    int used[16] = {0};
    setvbuf(stdout, out_buf, _IOFBF, sizeof out_buf);
    if (scanf("%15s", a) != 1) return 0;
    int n = strlen(a);
    qsort(a, n, 1, cmp_char);
    build_arrangements(a, n, used, cur, 0);
    printf("%d\n", found);
    return 0;
}
