#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* e is the difference of the difference; seats n + 1 and n + 2 only hold clean-up */
    long long *e = calloc((size_t)(n + 3), sizeof(long long));
    for (int k = 0; k < m; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        long long length = r - l + 1;
        e[l] += 1;
        e[r + 1] -= length + 1;
        e[r + 2] += length;
    }
    char *out = malloc((size_t)n * 22 + 2);
    size_t len = 0;
    long long slope = 0, a = 0;
    for (int j = 1; j <= n; j++) {
        slope += e[j];   /* how much seat j gets more than seat j - 1 */
        a += slope;      /* the laddoos of seat j */
        len += (size_t)sprintf(out + len, j < n ? "%lld " : "%lld\n", a);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(e);
    return 0;
}
