#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long r, d; } Lot;
static int by_release(const void* a, const void* b) {
    long long x = ((const Lot*)a)->r, y = ((const Lot*)b)->r;
    return (x > y) - (x < y);
}
static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* every lot needs p minutes; lot i arrives at r[i] and must be done by d[i] */
long long closing_minute(int n, long long p, const long long* r, const long long* d) {
    static Lot lots[2000];
    static long long dues[2000], start[2000], lows[2000], highs[2000], waiting[2000];
    for (int i = 0; i < n; i++) {
        lots[i].r = r[i];
        lots[i].d = d[i];
        dues[i] = d[i];
    }
    qsort(lots, n, sizeof(Lot), by_release);
    qsort(dues, n, sizeof(long long), by_value);
    int m = 0, size = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || dues[m - 1] != dues[i]) dues[m++] = dues[i];
    for (int j = 0; j < m; j++) start[j] = dues[j];
    int first = m;
    for (int i = n - 1; i >= 0;) {
        long long release = lots[i].r;
        while (i >= 0 && lots[i].r == release) {
            int k = 0;
            while (dues[k] < lots[i].d) k++;
            if (k < first) first = k;
            for (int j = k; j < m; j++) {
                long long s = start[j] - p;
                int lo = 0, hi = size;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (highs[mid] > s) lo = mid + 1;
                    else hi = mid;
                }
                if (lo > 0 && lows[lo - 1] < s) s = lows[lo - 1];
                start[j] = s;
            }
            i--;
        }
        long long latest = start[first];
        for (int j = first; j < m; j++)
            if (start[j] < latest) latest = start[j];
        if (latest < release) return -1;
        if (latest < release + p) {
            long long low = latest - p, high = release;
            while (size > 0 && high > lows[size - 1]) {
                if (highs[size - 1] > high) high = highs[size - 1];
                size--;
            }
            lows[size] = low;
            highs[size] = high;
            size++;
        }
    }
    long long now = 0;
    int at = 0, gap = size - 1, held = 0;
    for (int done = 0; done < n; done++) {
        if (held == 0 && lots[at].r > now) now = lots[at].r;
        while (gap >= 0 && highs[gap] <= now) gap--;
        if (gap >= 0 && lows[gap] < now) now = highs[gap];
        while (at < n && lots[at].r <= now) waiting[held++] = lots[at++].d;
        int best = 0;
        for (int k = 1; k < held; k++)
            if (waiting[k] < waiting[best]) best = k;
        long long due = waiting[best];
        waiting[best] = waiting[--held];
        if (now + p > due) return -1;
        now += p;
    }
    return now;
}

int main(void) {
    int n;
    long long p;
    if (scanf("%d %lld", &n, &p) != 2) return 0;
    long long* r = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &r[i], &d[i]);
    printf("%lld\n", closing_minute(n, p, r, d));
    free(r);
    free(d);
    return 0;
}
