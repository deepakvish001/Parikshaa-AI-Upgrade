#include <stdio.h>
#include <stdlib.h>

typedef struct { int cap, rent; } Hall;

static int by_capacity(const void *x, const void *y) {
    const Hall *a = x, *b = y;
    if (a->cap != b->cap) return a->cap < b->cap ? -1 : 1;
    return (a->rent > b->rent) - (a->rent < b->rent);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    Hall *h = malloc(sizeof(Hall) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d %d", &h[i].cap, &h[i].rent);
    qsort(h, (size_t)n, sizeof(Hall), by_capacity);
    int *suf = malloc(sizeof(int) * (size_t)n);   /* smallest rent among halls i .. n - 1 */
    for (int i = n - 1; i >= 0; i--) {
        suf[i] = h[i].rent;
        if (i + 1 < n && suf[i + 1] < suf[i]) suf[i] = suf[i + 1];
    }
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    while (q--) {
        int g;
        scanf("%d", &g);
        /* first true of "cap[i] >= g" */
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (h[mid].cap >= g) {
                idx = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        len += (size_t)sprintf(out + len, "%d\n", idx >= 0 ? suf[idx] : -1);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(suf);
    free(h);
    return 0;
}
