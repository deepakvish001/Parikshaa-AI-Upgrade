#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long l, r; } Slot;

static int by_length(const void *x, const void *y) {
    const Slot *a = x, *b = y;
    long long la = a->r - a->l, lb = b->r - b->l;
    if (la != lb) return la < lb ? -1 : 1;
    return (a->l > b->l) - (a->l < b->l);
}

static int by_end(const void *x, const void *y) {
    const Slot *a = x, *b = y;
    return (a->r > b->r) - (a->r < b->r);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Slot *s = malloc(sizeof(Slot) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &s[i].l, &s[i].r);

    /* Raju's rule: the shortest slot first (ties: the earlier start), taken if it is still free.
       starts / ends hold the taken slots sorted by start; they never overlap each other. */
    qsort(s, (size_t)n, sizeof(Slot), by_length);
    long long *starts = malloc(sizeof(long long) * (size_t)n), *ends = malloc(sizeof(long long) * (size_t)n);
    int cnt = 0, g = 0;
    for (int i = 0; i < n; i++) {
        long long l = s[i].l, r = s[i].r;
        int lo = 0, hi = cnt;   /* k = the number of taken slots that start before r */
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (starts[mid] < r) lo = mid + 1; else hi = mid;
        }
        int k = lo;
        if (k > 0 && ends[k - 1] > l) continue;
        memmove(starts + k + 1, starts + k, sizeof(long long) * (size_t)(cnt - k));
        memmove(ends + k + 1, ends + k, sizeof(long long) * (size_t)(cnt - k));
        starts[k] = l;
        ends[k] = r;
        cnt++;
        g++;
    }

    /* The true maximum: by end time, take every slot that starts at or after the last end. */
    qsort(s, (size_t)n, sizeof(Slot), by_end);
    int best = 0;
    long long last = 0;
    for (int i = 0; i < n; i++) {
        if (s[i].l >= last) {
            best++;
            last = s[i].r;
        }
    }
    printf("%d %d\n%s\n", g, best, g == best ? "YES" : "NO");
    free(s);
    free(starts);
    free(ends);
    return 0;
}
