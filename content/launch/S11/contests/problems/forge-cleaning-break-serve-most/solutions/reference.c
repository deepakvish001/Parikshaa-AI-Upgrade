#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Customer i has window l[i]..r[i] and needs p[i] minutes. Returns the number served and writes t. */
static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
int best_break(int n, int T, int d, const int* l, const int* r, const int* p, int* start) {
    int last = T - d;
    int* begins = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    int m = 0;
    for (int i = 0; i < n; i++) {
        int lo = r[i] - p[i] - d + 1;
        if (lo < 0) lo = 0;
        int hi = l[i] + p[i] - 1;
        if (hi > last) hi = last;
        if (lo <= hi) {
            begins[m] = lo;
            ends[m] = hi + 1;
            m++;
        }
    }
    qsort(begins, m, sizeof(int), by_value);
    qsort(ends, m, sizeof(int), by_value);
    int lost = n + 1, when = 0, opened = 0, closed = 0;
    for (int k = -1; k < m; k++) {
        int t = k < 0 ? 0 : ends[k];
        if (t > last) break;
        while (opened < m && begins[opened] <= t) opened++;
        while (closed < m && ends[closed] <= t) closed++;
        if (opened - closed < lost) {
            lost = opened - closed;
            when = t;
        }
    }
    free(begins);
    free(ends);
    *start = when;
    return n - lost;
}

int main(void) {
    int n, T, d;
    if (scanf("%d %d %d", &n, &T, &d) != 3) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &l[i], &r[i], &p[i]);
    int start;
    int served = best_break(n, T, d, l, r, p, &start);
    printf("%d %d\n", served, start);
    free(l);
    free(r);
    free(p);
    return 0;
}
