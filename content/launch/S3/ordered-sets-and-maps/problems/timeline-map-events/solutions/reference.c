#include <stdio.h>
#include <stdlib.h>

/* C has no sorted map. Sort the log lines by minute, add up the lines of each minute while
   walking the sorted array, and keep the minutes and the levels in 2 arrays. A question x is
   answered by a binary search for the last minute <= x. The level needs long long. */
#define MAXN 40000
typedef struct { int t; long long d; } Line;
static Line lines[MAXN];
static int times[MAXN];
static long long level[MAXN];

static int by_minute(const void *p, const void *q) {
    int a = ((const Line *)p)->t, b = ((const Line *)q)->t;
    return (a > b) - (a < b);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d %lld", &lines[i].t, &lines[i].d) != 2) return 0;
    qsort(lines, n, sizeof(Line), by_minute);
    int k = 0;
    long long cur = 0, best = -1;
    int bestT = 0;
    for (int i = 0; i < n; i++) {
        cur += lines[i].d;
        if (i + 1 < n && lines[i + 1].t == lines[i].t) continue; /* same minute goes on */
        times[k] = lines[i].t;
        level[k++] = cur;
        if (cur > best) {
            best = cur;
            bestT = lines[i].t;
        }
    }
    char *out = malloc((size_t)(q + 1) * 24);
    size_t len = sprintf(out, "%lld %d\n", best, bestT);
    for (int j = 0; j < q; j++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        int lo = 0, hi = k; /* first index with times[i] > x */
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (times[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        len += sprintf(out + len, "%lld\n", lo > 0 ? level[lo - 1] : 0LL);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
