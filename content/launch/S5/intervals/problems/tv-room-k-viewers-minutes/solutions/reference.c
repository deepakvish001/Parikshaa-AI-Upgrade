#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* views as flat pairs (l, r); a student watches during [l, r).
   Each event is x * 2 + (0 for a leave, 1 for an arrival), so at the same minute a leave sorts first.
   Writes the peak and the crowded minutes (at least k watchers). */
void crowd_report(const int* views, int n, int k, long long* events, int* peak_out, long long* crowded_out) {
    for (int i = 0; i < n; i++) {
        events[2 * i] = (long long)views[2 * i] * 2 + 1;
        events[2 * i + 1] = (long long)views[2 * i + 1] * 2;
    }
    qsort(events, 2 * n, sizeof(long long), cmp_ll);
    int active = 0, peak = 0;
    long long prev = 0, crowded = 0;
    for (int i = 0; i < 2 * n; i++) {
        long long x = events[i] / 2;
        if (active >= k) crowded += x - prev;
        prev = x;
        active += (events[i] % 2 == 1) ? 1 : -1;
        if (active > peak) peak = active;
    }
    *peak_out = peak;
    *crowded_out = crowded;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int* views = (int*)malloc(sizeof(int) * 100002);
    long long* events = (long long*)malloc(sizeof(long long) * 100002);
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        for (int i = 0; i < 2 * n; i++) scanf("%d", &views[i]);
        int peak;
        long long crowded;
        crowd_report(views, n, k, events, &peak, &crowded);
        printf("%d %lld\n", peak, crowded);
    }
    free(views);
    free(events);
    return 0;
}
