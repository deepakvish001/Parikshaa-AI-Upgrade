#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long INF = 2000000000000000000LL;

static void put(long long* t, int size, int at, long long x) {
    at += size;
    t[at] = x;
    for (; at > 1; at >>= 1) t[at >> 1] = t[at] < t[at ^ 1] ? t[at] : t[at ^ 1];
}

static long long least(const long long* t, int size, int lo, int hi) {
    long long best = INF;
    for (lo += size, hi += size; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) { if (t[lo] < best) best = t[lo]; lo++; }
        if (hi & 1) { hi--; if (t[hi] < best) best = t[hi]; }
    }
    return best;
}

static int by_level(const void* x, const void* y) { return *(const int*)x - *(const int*)y; }

/* how many of the first size numbers of a sorted array are <= x */
static int up_to(const int* a, int size, int x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static long long smaller(long long x, long long y) { return x < y ? x : y; }

/* from and to are indexed 1..n. Returns the smallest total travel. */
long long least_travel(int n, int limit, int p, int q, const int* from, const int* to) {
    int* spots = (int*)malloc(n * sizeof(int));
    memcpy(spots, to + 1, n * sizeof(int));
    qsort(spots, n, sizeof(int), by_level);
    int size = 0;
    for (int i = 0; i < n; i++) if (i == 0 || spots[i] != spots[i - 1]) spots[size++] = spots[i];
    int* where = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) where[i] = up_to(spots, size, to[i]) - 1;
    long long* below = (long long*)malloc(2 * size * sizeof(long long));
    long long* above = (long long*)malloc(2 * size * sizeof(long long));
    for (int i = 0; i < 2 * size; i++) below[i] = above[i] = INF;
    int* newest = (int*)calloc(size, sizeof(int)); /* the latest run start that left a cage at this level */
    long long* road = (long long*)calloc(n + 1, sizeof(long long));
    long long* value = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) road[i] = road[i - 1] + abs(to[i - 1] - from[i]) + abs(from[i] - to[i]);
    long long load = abs(from[1] - to[1]);
    long long by_a = abs(p - from[1]) + load, by_b = abs(q - from[1]) + load;
    long long answer = n <= limit ? smaller(by_a, by_b) + road[n] : INF;
    for (int i = 2; i <= n; i++) {
        int k = i - limit - 1;
        if (k >= 2 && newest[where[k - 1]] == k) {
            put(below, size, where[k - 1], INF);
            put(above, size, where[k - 1], INF);
        }
        k = i - 1;
        if (k >= 2) {
            int at = where[k - 1];
            newest[at] = k; /* never worse than an older start at this level */
            put(below, size, at, value[k] - spots[at]);
            put(above, size, at, value[k] + spots[at]);
        }
        int a = from[i], cut = up_to(spots, size, a);
        long long best = smaller(least(below, size, 0, cut) + a, least(above, size, cut, size) - a);
        if (i - 1 <= limit) best = smaller(best, smaller(by_a + abs(q - a), by_b + abs(p - a)));
        value[i] = best + road[i - 1] + abs(a - to[i]) - road[i];
        if (n - i + 1 <= limit) answer = smaller(answer, value[i] + road[n]);
    }
    free(spots); free(where); free(below); free(above);
    free(newest); free(road); free(value);
    return answer;
}

int main(void) {
    int n, limit, p, q;
    if (scanf("%d %d %d %d", &n, &limit, &p, &q) != 4) return 0;
    int* from = (int*)calloc(n + 1, sizeof(int));
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%lld\n", least_travel(n, limit, p, q, from, to));
    free(from);
    free(to);
    return 0;
}
