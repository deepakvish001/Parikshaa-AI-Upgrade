#include <stdio.h>
#include <stdlib.h>

/* Sort the indices by (time, index), then add up the finish times in long long. */
static long long p[50005];
static int order[50005];
static char out[2 << 20];
static int olen = 0;

static int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    if (p[x] != p[y]) return p[x] < p[y] ? -1 : 1;
    return x - y;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int k = 0; k < n; k++) {
            if (scanf("%lld", &p[k]) != 1) return 0;
            order[k] = k;
        }
        qsort(order, n, sizeof(int), cmp);
        long long fin = 0, total = 0;
        for (int k = 0; k < n; k++) {
            fin += p[order[k]];
            total += fin;
        }
        olen += sprintf(out + olen, "%lld\n", total);
        for (int k = 0; k < n; k++) olen += sprintf(out + olen, k + 1 < n ? "%d " : "%d\n", order[k] + 1);
    }
    fwrite(out, 1, olen, stdout);
    return 0;
}
