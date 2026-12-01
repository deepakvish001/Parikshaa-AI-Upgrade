#include <stdio.h>
#include <stdlib.h>

/* Sort the gifts by (price, index) and take the cheapest while the total stays within B. */
typedef struct { long long p; int i; } Gift;
static Gift g[50005];
static int chosen[50005];

static int by_price(const void *x, const void *y) {
    const Gift *a = x, *b = y;
    if (a->p != b->p) return a->p < b->p ? -1 : 1;
    return a->i - b->i;
}

static int by_int(const void *x, const void *y) {
    return *(const int *)x - *(const int *)y;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)50000 * 8 + (size_t)t * 8 + 16);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        long long B;
        if (scanf("%d %lld", &n, &B) != 2) return 0;
        for (int i = 0; i < n; i++) {
            if (scanf("%lld", &g[i].p) != 1) return 0;
            g[i].i = i;
        }
        qsort(g, n, sizeof g[0], by_price);
        long long total = 0;
        int k = 0;
        while (k < n && total + g[k].p <= B) {
            total += g[k].p;
            k++;
        }
        for (int j = 0; j < k; j++) chosen[j] = g[j].i;
        qsort(chosen, k, sizeof chosen[0], by_int);
        pos += sprintf(out + pos, "%d", k);
        for (int j = 0; j < k; j++) pos += sprintf(out + pos, " %d", chosen[j] + 1);
        out[pos++] = '\n';
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
