#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int down_order(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}

static long long solve_fee(int n, const int* c, const int* p, const int* w, long long fee, int unit) {
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long* slot = (long long*)calloc(2 * n + 2, sizeof(long long));
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* filled = (int*)calloc(n + 1, sizeof(int));
    long long answer = 0;
    for (int i = 2; i <= n; i++) start[p[i] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int v = n; v >= 1; v--) {
        long long* first = slot + start[v];
        int have = filled[v], limit = c[v];
        long long full = total[v], shorter;
        qsort(first, have, sizeof(long long), down_order);
        for (int t = 0; t < have && t < limit; t++) full += first[t];
        shorter = have >= limit ? full - first[limit - 1] : full;
        if (v == 1) {
            answer = full;
            break;
        }
        int up = p[v];
        total[up] += full;
        long long gain = shorter + (unit ? 1 : w[v]) - fee - full;
        if (gain > 0) slot[start[up] + filled[up]++] = gain;
    }
    free(total);
    free(slot);
    free(start);
    free(filled);
    return answer;
}
/* c, p, w are indexed from 1; p[i] and w[i] are for i = 2..n. Returns the best gain or -1. */
long long best_flow(int n, int k, const int* c, const int* p, const int* w) {
    if (k > solve_fee(n, c, p, w, 0, 1)) return -1;
    long long low = -(n * 10000LL + 1), high = 10001;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long count = solve_fee(n, c, p, w, mid, 0) - solve_fee(n, c, p, w, mid + 1, 0);
        if (count <= k) high = mid;
        else low = mid + 1;
    }
    return solve_fee(n, c, p, w, low, 0) + low * k;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* c = (int*)calloc(n + 1, sizeof(int));
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* w = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &c[i]);
    for (int i = 2; i <= n; i++) scanf("%d %d", &p[i], &w[i]);
    printf("%lld\n", best_flow(n, k, c, p, w));
    free(c);
    free(p);
    free(w);
    return 0;
}
