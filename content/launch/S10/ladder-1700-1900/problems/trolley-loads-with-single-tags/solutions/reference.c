#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size = 1;
static long long *top, *lazy;

static long long larger(long long a, long long b) { return a > b ? a : b; }

static void add(int node, int lo, int hi, int l, int r, long long v) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        top[node] += v;
        lazy[node] += v;
        return;
    }
    int mid = (lo + hi) / 2;
    add(2 * node, lo, mid, l, r, v);
    add(2 * node + 1, mid + 1, hi, l, r, v);
    top[node] = larger(top[2 * node], top[2 * node + 1]) + lazy[node];
}

static void put(int at, long long value) {
    int node = size + at;
    for (int up = node >> 1; up > 0; up >>= 1) value -= lazy[up];
    top[node] = value;
    for (node >>= 1; node > 0; node >>= 1) top[node] = larger(top[2 * node], top[2 * node + 1]) + lazy[node];
}

static long long largest(int node, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return -2000000000000000000LL;
    if (l <= lo && hi <= r) return top[node];
    int mid = (lo + hi) / 2;
    return larger(largest(2 * node, lo, mid, l, r), largest(2 * node + 1, mid + 1, hi, l, r)) + lazy[node];
}

long long best_score(int n, const int* flight, int K, long long F) {
    while (size < n + 1) size *= 2;
    top = (long long*)malloc(2 * size * sizeof(long long));
    lazy = (long long*)calloc(2 * size, sizeof(long long));
    for (int i = 0; i < 2 * size; i++) top[i] = -1000000000000000000LL;
    int* last = (int*)calloc(n + 1, sizeof(int));
    int* before = (int*)calloc(n + 1, sizeof(int));
    long long* dp = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        int c = flight[i - 1];
        put(i - 1, dp[i - 1]);
        int p = last[c], pp = before[c];
        add(1, 0, size - 1, p, i - 1, 1);
        if (p) add(1, 0, size - 1, pp, p - 1, -1);
        before[c] = p;
        last[c] = i;
        int from = i > K ? i - K : 0;
        dp[i] = largest(1, 0, size - 1, from, i - 1) - F;
    }
    long long answer = dp[n];
    free(top);
    free(lazy);
    free(last);
    free(before);
    free(dp);
    return answer;
}

int main(void) {
    int n, K;
    long long F;
    if (scanf("%d %d %lld", &n, &K, &F) != 3) return 0;
    int* flight = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &flight[i]);
    printf("%lld\n", best_score(n, flight, K, F));
    free(flight);
    return 0;
}
