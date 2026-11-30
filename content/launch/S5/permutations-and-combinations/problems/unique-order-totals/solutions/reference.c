#include <stdio.h>
#include <stdlib.h>

static int found = 0;

static int cmp_int(const void *x, const void *y) {
    int p = *(const int *)x, q = *(const int *)y;
    return (p > q) - (p < q);
}

/* a is sorted. Prints every distinct way to finish cur[0..len-1] with items from
   a[start..n-1] whose prices add up to exactly left, in dictionary order. */
void build_orders(const int *a, int n, int start, int left, int *cur, int len) {
    if (left == 0) {
        for (int j = 0; j < len; j++) printf(j ? " %d" : "%d", cur[j]);
        printf("\n");
        found++;
        return;
    }
    for (int i = start; i < n; i++) {
        if (i > start && a[i] == a[i - 1]) continue; /* same price at this level: same orders */
        if (a[i] > left) break;                      /* sorted: every later price is too big too */
        cur[len] = a[i];
        build_orders(a, n, i + 1, left - a[i], cur, len + 1);
    }
}

int main(void) {
    static char out_buf[1 << 20];
    int n, k, a[25], cur[25];
    setvbuf(stdout, out_buf, _IOFBF, sizeof out_buf);
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int j = 0; j < n; j++) scanf("%d", &a[j]);
    qsort(a, n, sizeof(int), cmp_int);
    build_orders(a, n, 0, k, cur, 0);
    printf("%d\n", found);
    return 0;
}
