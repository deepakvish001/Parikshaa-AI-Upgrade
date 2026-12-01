#include <stdio.h>
#include <stdlib.h>

/* Sort, then count each run of equal colours. */
static int c[100005];

static int cmp(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 16 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%d", &c[i]) != 1) return 0;
        qsort(c, n, sizeof c[0], cmp);
        int top = 0, ways = 0, run = 0;
        for (int i = 0; i < n; i++) {
            run++;
            if (i + 1 == n || c[i + 1] != c[i]) {
                if (run > top) { top = run; ways = 1; }
                else if (run == top) ways++;
                run = 0;
            }
        }
        pos += sprintf(out + pos, "%d %d\n", n - top, ways);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
