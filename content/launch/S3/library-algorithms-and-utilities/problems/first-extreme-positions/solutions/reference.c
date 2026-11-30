#include <stdio.h>
#include <stdlib.h>

/* C has no min_element: 1 pass over days l..r. A strictly smaller value moves the lowest
   (so the first copy stays), a value at least as large moves the highest (so the last wins). */
int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)(n + 1));
    for (int i = 1; i <= n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int l, r;
        if (scanf("%d %d", &l, &r) != 2) return 0;
        int p = l, t = l;
        for (int d = l + 1; d <= r; d++) {
            if (a[d] < a[p]) p = d;
            if (a[d] >= a[t]) t = d;
        }
        len += sprintf(out + len, "%d %d\n", p, t);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
