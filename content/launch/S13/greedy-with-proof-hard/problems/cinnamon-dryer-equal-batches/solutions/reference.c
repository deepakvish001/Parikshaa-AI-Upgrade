#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long t, end;
    int first; /* place of the deadline in the sorted list of deadlines */
} Batch;

static int later_first(const void* a, const void* b) {
    long long x = ((const Batch*)a)->t, y = ((const Batch*)b)->t;
    return (x < y) - (x > y);
}

static int rising(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Can every batch end at its deadline plus delay? */
static int possible(long long delay, long long p, int n, const Batch* batches, int m, const long long* ends) {
    /* latest[x]: the latest start of the first batch, when the batches so far with
       deadline ends[x] or earlier are packed backwards from that deadline */
    static long long latest[505], low[505], high[505]; /* no batch may start strictly between low and high */
    static int seen[505];                              /* how many regions latest[x] has passed */
    int regions = 0;
    for (int x = 0; x < m; x++) {
        latest[x] = ends[x] + delay;
        seen[x] = 0;
    }
    for (int i = 0; i < n; i++) {
        long long t = batches[i].t, least = 4000000000000000000LL;
        for (int x = batches[i].first; x < m; x++) {
            long long c = latest[x] - p;
            int y = seen[x];
            while (y < regions && c < high[y]) {
                if (c > low[y]) c = low[y];
                y++;
            }
            seen[x] = y;
            latest[x] = c;
            if (c < least) least = c;
        }
        if (least < t) return 0;
        if (least < t + p) {
            low[regions] = least - p;
            high[regions++] = t;
        }
    }
    return 1;
}

/* r and d are 0-based. Return the smallest possible largest delay. */
long long least_delay(long long p, int n, const long long* r, const long long* d) {
    Batch* batches = (Batch*)malloc(n * sizeof(Batch));
    long long* ends = (long long*)malloc(n * sizeof(long long));
    int m = 0;
    for (int i = 0; i < n; i++) ends[i] = d[i];
    qsort(ends, n, sizeof(long long), rising);
    for (int i = 0; i < n; i++)
        if (i == 0 || ends[i] != ends[m - 1]) ends[m++] = ends[i];
    for (int i = 0; i < n; i++) {
        batches[i].t = r[i];
        batches[i].end = d[i];
        batches[i].first = 0;
        while (ends[batches[i].first] != d[i]) batches[i].first++;
    }
    qsort(batches, n, sizeof(Batch), later_first);
    long long small = 0, large = batches[0].t + n * p - ends[0];
    if (large < 0) large = 0;
    while (small < large) {
        long long middle = (small + large) / 2;
        if (possible(middle, p, n, batches, m, ends)) large = middle;
        else small = middle + 1;
    }
    free(batches);
    free(ends);
    return small;
}

int main(void) {
    int n;
    long long p;
    if (scanf("%d %lld", &n, &p) != 2) return 0;
    long long* r = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &r[i], &d[i]);
    printf("%lld\n", least_delay(p, n, r, d));
    free(r);
    free(d);
    return 0;
}
