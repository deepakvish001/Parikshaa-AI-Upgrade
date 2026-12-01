#include <stdio.h>
#include <string.h>

/* The flooded track is kept as disjoint stretches in two sorted arrays (starts, ends).
   Stretches that touch are always joined, so the ends are sorted too. A new report removes
   the stretches it joins with one memmove and inserts the joined stretch. */
static int starts[20005], ends[20005];
static int cnt = 0;

/* Adds [l, r) and returns the new total; *count gets the number of stretches. */
long long add_report(int l, int r, long long total, int *count) {
    int lo = 0, hi = cnt; /* hi = number of stretches with start <= r */
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (starts[mid] <= r) lo = mid + 1; else hi = mid;
    }
    hi = lo;
    lo = hi;
    while (lo > 0 && ends[lo - 1] >= l) lo--;
    if (lo < hi) {
        if (starts[lo] < l) l = starts[lo];
        if (ends[hi - 1] > r) r = ends[hi - 1];
        for (int j = lo; j < hi; j++) total -= ends[j] - starts[j];
        memmove(starts + lo + 1, starts + hi, (cnt - hi) * sizeof(int));
        memmove(ends + lo + 1, ends + hi, (cnt - hi) * sizeof(int));
        cnt -= hi - lo - 1;
    } else {
        memmove(starts + lo + 1, starts + lo, (cnt - lo) * sizeof(int));
        memmove(ends + lo + 1, ends + lo, (cnt - lo) * sizeof(int));
        cnt++;
    }
    starts[lo] = l;
    ends[lo] = r;
    *count = cnt;
    return total + (r - l);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;
    for (int k = 0; k < n; k++) {
        int l, r, count;
        scanf("%d %d", &l, &r);
        total = add_report(l, r, total, &count);
        printf("%d %lld\n", count, total);
    }
    return 0;
}
