#include <stdio.h>
#include <stdlib.h>

/* 2 of the first 3 weights are the common weight; print the 1 position that differs. */
static int a[50005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 8 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%d", &a[i]) != 1) return 0;
        int common = (a[0] == a[1] || a[0] == a[2]) ? a[0] : a[1];
        for (int i = 0; i < n; i++) {
            if (a[i] != common) {
                pos += sprintf(out + pos, "%d\n", i + 1);
                break;
            }
        }
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
