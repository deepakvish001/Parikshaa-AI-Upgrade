#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        /* zig-zag over the tiles 1..k+1, then the tiles k+2..n in order */
        int *p = malloc(sizeof(int) * (size_t)n);
        int len = 0, lo = 1, hi = k + 1;
        while (lo <= hi) {
            p[len++] = lo++;
            if (lo <= hi) p[len++] = hi--;
        }
        for (int v = k + 2; v <= n; v++) p[len++] = v;
        for (int i = 0; i < n; i++) printf("%d%c", p[i], i + 1 < n ? ' ' : '\n');
        free(p);
    }
    return 0;
}
