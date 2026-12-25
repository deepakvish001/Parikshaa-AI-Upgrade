#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int N, M;
static const int *Bend, *Cost;
/* best cost up to a hole; the same when the cable may still slide along the panel */
static long long *Exact, *Eased, Best;

static int clamp(int x, int a, int b) {
    return x < a ? a : x > b ? b : x;
}

/* The best ring through height start of panel 0; in panel i it stays in low[i]..high[i]. */
static long long lap(int start, const int* low, const int* high, int* path) {
    int a = start, b = start;
    for (int i = 0; i < N; i++) {
        long long *now = Exact + (size_t)i * M, *soft = Eased + (size_t)i * M;
        const int* row = Cost + (size_t)i * M;
        if (i == 0) now[start] = row[start];
        else {
            const long long* before = soft - M;
            long long w = Bend[i - 1];
            for (int x = low[i]; x <= high[i]; x++) {
                int y = clamp(x, a, b);
                now[x] = row[x] + before[y] + w * abs(x - y);
            }
            a = low[i], b = high[i];
        }
        long long w = Bend[i];
        soft[a] = now[a];
        for (int x = a + 1; x <= b; x++) soft[x] = now[x] < soft[x - 1] + w ? now[x] : soft[x - 1] + w;
        for (int x = b - 1; x >= a; x--)
            if (soft[x + 1] + w < soft[x]) soft[x] = soft[x + 1] + w;
    }
    long long total = 0;
    int x = start;
    path[0] = start;
    for (int i = N - 1; i > 0; i--) {
        long long *now = Exact + (size_t)i * M, *soft = Eased + (size_t)i * M, w = Bend[i];
        int y = clamp(x, low[i], high[i]);
        if (i == N - 1) total = soft[y] + w * abs(x - y);
        while (soft[y] != now[y]) {
            if (y > low[i] && soft[y - 1] + w == soft[y]) y--;
            else y++;
        }
        path[i] = x = y;
    }
    return total;
}

static void solve(int left, int right, const int* low, const int* high) {
    if (left > right) return;
    int start = (left + right) / 2;
    int* path = (int*)malloc(N * sizeof(int));
    long long price = lap(start, low, high, path);
    if (price < Best) Best = price;
    solve(left, start - 1, low, path);
    solve(start + 1, right, path, high);
    free(path);
}

/* bend[i] is the seam after panel i, cost[i * m + h] a hole, both from 0. Returns the smallest total. */
long long cheapest_ring(int n, int m, const int* bend, const int* cost) {
    N = n, M = m, Bend = bend, Cost = cost, Best = 1LL << 62;
    Exact = (long long*)malloc((size_t)n * m * sizeof(long long));
    Eased = (long long*)malloc((size_t)n * m * sizeof(long long));
    int* low = (int*)calloc(n, sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) high[i] = m - 1;
    solve(0, m - 1, low, high);
    free(Exact), free(Eased), free(low), free(high);
    return Best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* bend = (int*)malloc(n * sizeof(int));
    int* cost = (int*)malloc((size_t)n * m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &bend[i]);
    for (int i = 0; i < n * m; i++) scanf("%d", &cost[i]);
    printf("%lld\n", cheapest_ring(n, m, bend, cost));
    free(bend), free(cost);
    return 0;
}
